export const id = 365;
export const ids = [365];
export const modules = {
  55508: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => qE,
      g: () => PE,
      i: () => eE,
      j: () => nD,
      k: () => BE,
      o: () => sD,
      s: () => yE
    });
    var cD = aD(55517),
      mD = aD(55524),
      kD = aD(55542);
    class TD {
      constructor(DD, ED, aD, cD) {
        this.state = DD, this.pos = ED, this.explicit = aD, this.view = cD, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(DD) {
        let ED = (0, kD.ub)(this.state).resolveInner(this.pos, -1);
        for (; ED && DD.indexOf(ED.name) < 0;) ED = ED.parent;
        return ED ? {
          from: ED.from,
          to: this.pos,
          text: this.state.sliceDoc(ED.from, this.pos),
          type: ED.type
        } : null
      }
      matchBefore(DD) {
        let ED = this.state.doc.lineAt(this.pos),
          aD = Math.max(ED.from, this.pos - 250),
          cD = ED.text.slice(aD - ED.from, this.pos - ED.from),
          mD = cD.search(yD(DD, !1));
        return mD < 0 ? null : {
          from: aD + mD,
          to: this.pos,
          text: cD.slice(mD)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(DD, ED, aD) {
        "abort" == DD && this.abortListeners && (this.abortListeners.push(ED), aD && aD.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function vD(DD) {
      let ED = Object.keys(DD).join(""),
        aD = /\w/.test(ED);
      return aD && (ED = ED.replace(/\w/g, "")), `[${aD?"\\w":""}${ED.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function nD(DD) {
      let ED = DD.map((DD => "string" == typeof DD ? {
          label: DD
        } : DD)),
        [aD, cD] = ED.every((DD => /^\w+$/.test(DD.label))) ? [/\w*$/, /\w+$/] : function(DD) {
          let ED = Object.create(null),
            aD = Object.create(null);
          for (let {
              label: mD
            }
            of DD) {
            ED[mD[0]] = !0;
            for (let DD = 1; DD < mD.length; DD++) aD[mD[DD]] = !0
          }
          let cD = vD(ED) + vD(aD) + "*$";
          return [new RegExp("^" + cD), new RegExp(cD)]
        }(ED);
      return DD => {
        let mD = DD.matchBefore(cD);
        return mD || DD.explicit ? {
          from: mD ? mD.from : DD.pos,
          options: ED,
          validFor: aD
        } : null
      }
    }

    function sD(DD, ED) {
      return aD => {
        for (let ED = (0, kD.ub)(aD.state).resolveInner(aD.pos, -1); ED; ED = ED.parent) {
          if (DD.indexOf(ED.name) > -1) return null;
          if (ED.type.isTop) break
        }
        return ED(aD)
      }
    }
    class ID {
      constructor(DD, ED, aD, cD) {
        this.completion = DD, this.source = ED, this.match = aD, this.score = cD
      }
    }

    function uD(DD) {
      return DD.selection.main.from
    }

    function yD(DD, ED) {
      var aD;
      let {
        source: cD
      } = DD, mD = ED && "^" != cD[0], kD = "$" != cD[cD.length - 1];
      return mD || kD ? new RegExp(`${mD?"^":""}(?:${cD})${kD?"$":""}`, null !== (aD = DD.flags) && void 0 !== aD ? aD : DD.ignoreCase ? "i" : "") : DD
    }
    const SD = cD.e.define();

    function CD(DD, ED, aD, mD) {
      let {
        main: kD
      } = DD.selection, TD = aD - kD.from, vD = mD - kD.from;
      return {
        ...DD.changeByRange((nD => {
          if (nD != kD && aD != mD && DD.sliceDoc(nD.from + TD, nD.from + vD) != DD.sliceDoc(aD, mD)) return {
            range: nD
          };
          let sD = DD.toText(ED);
          return {
            changes: {
              from: nD.from + TD,
              to: mD == kD.from ? nD.to : nD.from + vD,
              insert: sD
            },
            range: cD.n.cursor(nD.from + TD + sD.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const FD = new WeakMap;

    function jD(DD) {
      if (!Array.isArray(DD)) return DD;
      let ED = FD.get(DD);
      return ED || FD.set(DD, ED = nD(DD)), ED
    }
    const VD = cD.E.define(),
      eD = cD.E.define();
    class bD {
      constructor(DD) {
        this.pattern = DD, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let ED = 0; ED < DD.length;) {
          let aD = (0, cD.L)(DD, ED),
            mD = (0, cD.O)(aD);
          this.chars.push(aD);
          let kD = DD.slice(ED, ED + mD),
            TD = kD.toUpperCase();
          this.folded.push((0, cD.L)(TD == kD ? kD.toLowerCase() : TD, 0)), ED += mD
        }
        this.astral = DD.length != this.chars.length
      }
      ret(DD, ED) {
        return this.score = DD, this.matched = ED, this
      }
      match(DD) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (DD.length < this.pattern.length) return null;
        let {
          chars: ED,
          folded: aD,
          any: mD,
          precise: kD,
          byWord: TD
        } = this;
        if (1 == ED.length) {
          let mD = (0, cD.L)(DD, 0),
            kD = (0, cD.O)(mD),
            TD = kD == DD.length ? 0 : -100;
          if (mD == ED[0]);
          else {
            if (mD != aD[0]) return null;
            TD += -200
          }
          return this.ret(TD, [0, kD])
        }
        let vD = DD.indexOf(this.pattern);
        if (0 == vD) return this.ret(DD.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let nD = ED.length,
          sD = 0;
        if (vD < 0) {
          for (let kD = 0, TD = Math.min(DD.length, 200); kD < TD && sD < nD;) {
            let TD = (0, cD.L)(DD, kD);
            TD != ED[sD] && TD != aD[sD] || (mD[sD++] = kD), kD += (0, cD.O)(TD)
          }
          if (sD < nD) return null
        }
        let ID = 0,
          uD = 0,
          yD = !1,
          SD = 0,
          CD = -1,
          FD = -1,
          jD = /[a-z]/.test(DD),
          VD = !0;
        for (let eD = 0, bD = Math.min(DD.length, 200), WD = 0; eD < bD && uD < nD;) {
          let mD = (0, cD.L)(DD, eD);
          vD < 0 && (ID < nD && mD == ED[ID] && (kD[ID++] = eD), SD < nD && (mD == ED[SD] || mD == aD[SD] ? (0 == SD && (CD = eD), FD = eD + 1, SD++) : SD = 0));
          let sD, bD = mD < 255 ? mD >= 48 && mD <= 57 || mD >= 97 && mD <= 122 ? 2 : mD >= 65 && mD <= 90 ? 1 : 0 : (sD = (0, cD.bb)(mD)) != sD.toLowerCase() ? 1 : sD != sD.toUpperCase() ? 2 : 0;
          (!eD || 1 == bD && jD || 0 == WD && 0 != bD) && (ED[uD] == mD || aD[uD] == mD && (yD = !0) ? TD[uD++] = eD : TD.length && (VD = !1)), WD = bD, eD += (0, cD.O)(mD)
        }
        return uD == nD && 0 == TD[0] && VD ? this.result((yD ? -200 : 0) - 100, TD, DD) : SD == nD && 0 == CD ? this.ret(-200 - DD.length + (FD == DD.length ? 0 : -100), [0, FD]) : vD > -1 ? this.ret(-700 - DD.length, [vD, vD + this.pattern.length]) : SD == nD ? this.ret(-900 - DD.length, [CD, FD]) : uD == nD ? this.result((yD ? -200 : 0) - 100 - 700 + (VD ? 0 : -1100), TD, DD) : 2 == ED.length ? null : this.result((mD[0] ? -700 : 0) - 200 - 1100, mD, DD)
      }
      result(DD, ED, aD) {
        let mD = [],
          kD = 0;
        for (let TD of ED) {
          let DD = TD + (this.astral ? (0, cD.O)((0, cD.L)(aD, TD)) : 1);
          kD && mD[kD - 1] == TD ? mD[kD - 1] = DD : (mD[kD++] = TD, mD[kD++] = DD)
        }
        return this.ret(DD - aD.length, mD)
      }
    }
    class WD {
      constructor(DD) {
        this.pattern = DD, this.matched = [], this.score = 0, this.folded = DD.toLowerCase()
      }
      match(DD) {
        if (DD.length < this.pattern.length) return null;
        let ED = DD.slice(0, this.pattern.length),
          aD = ED == this.pattern ? 0 : ED.toLowerCase() == this.folded ? -200 : null;
        return null == aD ? null : (this.matched = [0, ED.length], this.score = aD + (DD.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const wD = cD.p.define({
      combine: DD => (0, cD.Q)(DD, {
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
        positionInfo: AD,
        filterStrict: !1,
        compareCompletions: (DD, ED) => (DD.sortText || DD.label).localeCompare(ED.sortText || ED.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (DD, ED) => DD && ED,
        closeOnBlur: (DD, ED) => DD && ED,
        icons: (DD, ED) => DD && ED,
        tooltipClass: (DD, ED) => aD => MD(DD(aD), ED(aD)),
        optionClass: (DD, ED) => aD => MD(DD(aD), ED(aD)),
        addToOptions: (DD, ED) => DD.concat(ED),
        filterStrict: (DD, ED) => DD || ED
      })
    });

    function MD(DD, ED) {
      return DD ? ED ? DD + " " + ED : DD : ED
    }

    function AD(DD, ED, aD, cD, kD, TD) {
      let vD, nD, sD = DD.textDirection == mD.d.RTL,
        ID = sD,
        uD = !1,
        yD = "top",
        SD = ED.left - kD.left,
        CD = kD.right - ED.right,
        FD = cD.right - cD.left,
        jD = cD.bottom - cD.top;
      if (ID && SD < Math.min(FD, CD) ? ID = !1 : !ID && CD < Math.min(FD, SD) && (ID = !0), FD <= (ID ? SD : CD)) vD = Math.max(kD.top, Math.min(aD.top, kD.bottom - jD)) - ED.top, nD = Math.min(400, ID ? SD : CD);
      else {
        uD = !0, nD = Math.min(400, (sD ? ED.right : kD.right - ED.left) - 30);
        let DD = kD.bottom - ED.bottom;
        DD >= jD || DD > ED.top ? vD = aD.bottom - ED.top : (yD = "bottom", vD = ED.bottom - aD.top)
      }
      return {
        style: `${yD}: ${vD/((ED.bottom-ED.top)/TD.offsetHeight)}px; max-width: ${nD/((ED.right-ED.left)/TD.offsetWidth)}px`,
        class: "cm-completionInfo-" + (uD ? sD ? "left-narrow" : "right-narrow" : ID ? "left" : "right")
      }
    }
    const PD = cD.E.define();

    function ND(DD, ED, aD) {
      if (DD <= aD) return {
        from: 0,
        to: DD
      };
      if (ED < 0 && (ED = 0), ED <= DD >> 1) {
        let DD = Math.floor(ED / aD);
        return {
          from: DD * aD,
          to: (DD + 1) * aD
        }
      }
      let cD = Math.floor((DD - ED) / aD);
      return {
        from: DD - (cD + 1) * aD,
        to: DD - cD * aD
      }
    }
    class GD {
      constructor(DD, ED, aD) {
        this.view = DD, this.stateField = ED, this.applyCompletion = aD, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: DD => this.placeInfo(DD),
          key: this
        }, this.space = null, this.currentClass = "";
        let cD = DD.state.field(ED),
          {
            options: mD,
            selected: kD
          } = cD.open,
          TD = DD.state.facet(wD);
        this.optionContent = function(DD) {
          let ED = DD.addToOptions.slice();
          return DD.icons && ED.push({
            render(DD) {
              let ED = document.createElement("div");
              return ED.classList.add("cm-completionIcon"), DD.type && ED.classList.add(...DD.type.split(/\s+/g).map((DD => "cm-completionIcon-" + DD))), ED.setAttribute("aria-hidden", "true"), ED
            },
            position: 20
          }), ED.push({
            render(DD, ED, aD, cD) {
              let mD = document.createElement("span");
              mD.className = "cm-completionLabel";
              let kD = DD.displayLabel || DD.label,
                TD = 0;
              for (let vD = 0; vD < cD.length;) {
                let DD = cD[vD++],
                  ED = cD[vD++];
                DD > TD && mD.appendChild(document.createTextNode(kD.slice(TD, DD)));
                let aD = mD.appendChild(document.createElement("span"));
                aD.appendChild(document.createTextNode(kD.slice(DD, ED))), aD.className = "cm-completionMatchedText", TD = ED
              }
              return TD < kD.length && mD.appendChild(document.createTextNode(kD.slice(TD))), mD
            },
            position: 50
          }, {
            render(DD) {
              if (!DD.detail) return null;
              let ED = document.createElement("span");
              return ED.className = "cm-completionDetail", ED.textContent = DD.detail, ED
            },
            position: 80
          }), ED.sort(((DD, ED) => DD.position - ED.position)).map((DD => DD.render))
        }(TD), this.optionClass = TD.optionClass, this.tooltipClass = TD.tooltipClass, this.range = ND(mD.length, kD, TD.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(DD.state), this.dom.addEventListener("mousedown", (aD => {
          let {
            options: cD
          } = DD.state.field(ED).open;
          for (let ED, mD = aD.target; mD && mD != this.dom; mD = mD.parentNode)
            if ("LI" == mD.nodeName && (ED = /-(\d+)$/.exec(mD.id)) && +ED[1] < cD.length) return this.applyCompletion(DD, cD[+ED[1]]), void aD.preventDefault();
          if (aD.target == this.list) {
            let ED = this.list.classList.contains("cm-completionListIncompleteTop") && aD.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && aD.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != ED && (DD.dispatch({
              effects: PD.of(ED)
            }), aD.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (ED => {
          let aD = DD.state.field(this.stateField, !1);
          aD && aD.tooltip && DD.state.facet(wD).closeOnBlur && ED.relatedTarget != DD.contentDOM && DD.dispatch({
            effects: eD.of(null)
          })
        })), this.showOptions(mD, cD.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(DD, ED) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(DD, ED, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(DD) {
        var ED;
        let aD = DD.state.field(this.stateField),
          cD = DD.startState.field(this.stateField);
        if (this.updateTooltipClass(DD.state), aD != cD) {
          let {
            options: mD,
            selected: kD,
            disabled: TD
          } = aD.open;
          cD.open && cD.open.options == mD || (this.range = ND(mD.length, kD, DD.state.facet(wD).maxRenderedOptions), this.showOptions(mD, aD.id)), this.updateSel(), TD != (null === (ED = cD.open) || void 0 === ED ? void 0 : ED.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!TD)
        }
      }
      updateTooltipClass(DD) {
        let ED = this.tooltipClass(DD);
        if (ED != this.currentClass) {
          for (let DD of this.currentClass.split(" ")) DD && this.dom.classList.remove(DD);
          for (let DD of ED.split(" ")) DD && this.dom.classList.add(DD);
          this.currentClass = ED
        }
      }
      positioned(DD) {
        this.space = DD, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let DD = this.view.state.field(this.stateField),
          ED = DD.open;
        (ED.selected > -1 && ED.selected < this.range.from || ED.selected >= this.range.to) && (this.range = ND(ED.options.length, ED.selected, this.view.state.facet(wD).maxRenderedOptions), this.showOptions(ED.options, DD.id));
        let aD = this.updateSelectedOption(ED.selected);
        if (aD) {
          this.destroyInfo();
          let {
            completion: cD
          } = ED.options[ED.selected], {
            info: kD
          } = cD;
          if (!kD) return;
          let TD = "string" === typeof kD ? document.createTextNode(kD) : kD(cD);
          if (!TD) return;
          "then" in TD ? TD.then((ED => {
            ED && this.view.state.field(this.stateField, !1) == DD && this.addInfoPane(ED, cD)
          })).catch((DD => (0, mD.S)(this.view.state, DD, "completion info"))) : (this.addInfoPane(TD, cD), aD.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(DD, ED) {
        this.destroyInfo();
        let aD = this.info = document.createElement("div");
        if (aD.className = "cm-tooltip cm-completionInfo", aD.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != DD.nodeType) aD.appendChild(DD), this.infoDestroy = null;
        else {
          let {
            dom: ED,
            destroy: cD
          } = DD;
          aD.appendChild(ED), this.infoDestroy = cD || null
        }
        this.dom.appendChild(aD), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(DD) {
        let ED = null;
        for (let aD = this.list.firstChild, cD = this.range.from; aD; aD = aD.nextSibling, cD++) "LI" == aD.nodeName && aD.id ? cD == DD ? aD.hasAttribute("aria-selected") || (aD.setAttribute("aria-selected", "true"), ED = aD) : aD.hasAttribute("aria-selected") && (aD.removeAttribute("aria-selected"), aD.removeAttribute("aria-describedby")) : cD--;
        return ED && function(DD, ED) {
          let aD = DD.getBoundingClientRect(),
            cD = ED.getBoundingClientRect(),
            mD = aD.height / DD.offsetHeight;
          cD.top < aD.top ? DD.scrollTop -= (aD.top - cD.top) / mD : cD.bottom > aD.bottom && (DD.scrollTop += (cD.bottom - aD.bottom) / mD)
        }(this.list, ED), ED
      }
      measureInfo() {
        let DD = this.dom.querySelector("[aria-selected]");
        if (!DD || !this.info) return null;
        let ED = this.dom.getBoundingClientRect(),
          aD = this.info.getBoundingClientRect(),
          cD = DD.getBoundingClientRect(),
          mD = this.space;
        if (!mD) {
          let DD = this.dom.ownerDocument.documentElement;
          mD = {
            left: 0,
            top: 0,
            right: DD.clientWidth,
            bottom: DD.clientHeight
          }
        }
        return cD.top > Math.min(mD.bottom, ED.bottom) - 10 || cD.bottom < Math.max(mD.top, ED.top) + 10 ? null : this.view.state.facet(wD).positionInfo(this.view, ED, cD, aD, mD, this.dom)
      }
      placeInfo(DD) {
        this.info && (DD ? (DD.style && (this.info.style.cssText = DD.style), this.info.className = "cm-tooltip cm-completionInfo " + (DD.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(DD, ED, aD) {
        const cD = document.createElement("ul");
        cD.id = ED, cD.setAttribute("role", "listbox"), cD.setAttribute("aria-expanded", "true"), cD.setAttribute("aria-label", this.view.state.phrase("Completions")), cD.addEventListener("mousedown", (DD => {
          DD.target == cD && DD.preventDefault()
        }));
        let mD = null;
        for (let kD = aD.from; kD < aD.to; kD++) {
          let {
            completion: TD,
            match: vD
          } = DD[kD], {
            section: nD
          } = TD;
          if (nD) {
            let DD = "string" == typeof nD ? nD : nD.name;
            if (DD != mD && (kD > aD.from || 0 == aD.from))
              if (mD = DD, "string" != typeof nD && nD.header) cD.appendChild(nD.header(nD));
              else {
                cD.appendChild(document.createElement("completion-section")).textContent = DD
              }
          }
          const sD = cD.appendChild(document.createElement("li"));
          sD.id = ED + "-" + kD, sD.setAttribute("role", "option");
          let ID = this.optionClass(TD);
          ID && (sD.className = ID);
          for (let DD of this.optionContent) {
            let ED = DD(TD, this.view.state, this.view, vD);
            ED && sD.appendChild(ED)
          }
        }
        return aD.from && cD.classList.add("cm-completionListIncompleteTop"), aD.to < DD.length && cD.classList.add("cm-completionListIncompleteBottom"), cD
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function tD(DD, ED) {
      return aD => new GD(aD, DD, ED)
    }

    function KD(DD) {
      return 100 * (DD.boost || 0) + (DD.apply ? 10 : 0) + (DD.info ? 5 : 0) + (DD.type ? 1 : 0)
    }
    class HD {
      constructor(DD, ED, aD, cD, mD, kD) {
        this.options = DD, this.attrs = ED, this.tooltip = aD, this.timestamp = cD, this.selected = mD, this.disabled = kD
      }
      setSelected(DD, ED) {
        return DD == this.selected || DD >= this.options.length ? this : new HD(this.options, BD(ED, DD), this.tooltip, this.timestamp, DD, this.disabled)
      }
      static build(DD, ED, aD, cD, mD, kD) {
        if (cD && !kD && DD.some((DD => DD.isPending))) return cD.setDisabled();
        let TD = function(DD, ED) {
          let aD = [],
            cD = null,
            mD = null,
            kD = DD => {
              aD.push(DD);
              let {
                section: ED
              } = DD.completion;
              if (ED) {
                cD || (cD = []);
                let DD = "string" == typeof ED ? ED : ED.name;
                cD.some((ED => ED.name == DD)) || cD.push("string" == typeof ED ? {
                  name: DD
                } : ED)
              }
            },
            TD = ED.facet(wD);
          for (let uD of DD)
            if (uD.hasResult()) {
              let DD = uD.result.getMatch;
              if (!1 === uD.result.filter)
                for (let ED of uD.result.options) kD(new ID(ED, uD.source, DD ? DD(ED) : [], 1e9 - aD.length));
              else {
                let aD, cD = ED.sliceDoc(uD.from, uD.to),
                  vD = TD.filterStrict ? new WD(cD) : new bD(cD);
                for (let ED of uD.result.options)
                  if (aD = vD.match(ED.label)) {
                    let cD = ED.displayLabel ? DD ? DD(ED, aD.matched) : [] : aD.matched,
                      TD = aD.score + (ED.boost || 0);
                    if (kD(new ID(ED, uD.source, cD, TD)), "object" == typeof ED.section && "dynamic" === ED.section.rank) {
                      let {
                        name: DD
                      } = ED.section;
                      mD || (mD = Object.create(null)), mD[DD] = Math.max(TD, mD[DD] || -1e9)
                    }
                  }
              }
            } if (cD) {
            let DD = Object.create(null),
              ED = 0,
              kD = (DD, ED) => ("dynamic" === DD.rank && "dynamic" === ED.rank ? mD[ED.name] - mD[DD.name] : 0) || ("number" == typeof DD.rank ? DD.rank : 1e9) - ("number" == typeof ED.rank ? ED.rank : 1e9) || (DD.name < ED.name ? -1 : 1);
            for (let aD of cD.sort(kD)) ED -= 1e5, DD[aD.name] = ED;
            for (let cD of aD) {
              let {
                section: ED
              } = cD.completion;
              ED && (cD.score += DD["string" == typeof ED ? ED : ED.name])
            }
          }
          let vD = [],
            nD = null,
            sD = TD.compareCompletions;
          for (let ID of aD.sort(((DD, ED) => ED.score - DD.score || sD(DD.completion, ED.completion)))) {
            let DD = ID.completion;
            !nD || nD.label != DD.label || nD.detail != DD.detail || null != nD.type && null != DD.type && nD.type != DD.type || nD.apply != DD.apply || nD.boost != DD.boost ? vD.push(ID) : KD(ID.completion) > KD(nD) && (vD[vD.length - 1] = ID), nD = ID.completion
          }
          return vD
        }(DD, ED);
        if (!TD.length) return cD && DD.some((DD => DD.isPending)) ? cD.setDisabled() : null;
        let vD = ED.facet(wD).selectOnOpen ? 0 : -1;
        if (cD && cD.selected != vD && -1 != cD.selected) {
          let DD = cD.options[cD.selected].completion;
          for (let ED = 0; ED < TD.length; ED++)
            if (TD[ED].completion == DD) {
              vD = ED;
              break
            }
        }
        return new HD(TD, BD(aD, vD), {
          pos: DD.reduce(((DD, ED) => ED.hasResult() ? Math.min(DD, ED.from) : DD), 1e8),
          create: zD,
          above: mD.aboveCursor
        }, cD ? cD.timestamp : Date.now(), vD, !1)
      }
      map(DD) {
        return new HD(this.options, this.attrs, {
          ...this.tooltip,
          pos: DD.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new HD(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class QD {
      constructor(DD, ED, aD) {
        this.active = DD, this.id = ED, this.open = aD
      }
      static start() {
        return new QD(JD, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(DD) {
        let {
          state: ED
        } = DD, aD = ED.facet(wD), cD = (aD.override || ED.languageDataAt("autocomplete", uD(ED)).map(jD)).map((ED => (this.active.find((DD => DD.source == ED)) || new XD(ED, this.active.some((DD => 0 != DD.state)) ? 1 : 0)).update(DD, aD)));
        cD.length == this.active.length && cD.every(((DD, ED) => DD == this.active[ED])) && (cD = this.active);
        let mD = this.open,
          kD = DD.effects.some((DD => DD.is(LD)));
        mD && DD.docChanged && (mD = mD.map(DD.changes)), DD.selection || cD.some((ED => ED.hasResult() && DD.changes.touchesRange(ED.from, ED.to))) || ! function(DD, ED) {
          if (DD == ED) return !0;
          for (let aD = 0, cD = 0;;) {
            for (; aD < DD.length && !DD[aD].hasResult();) aD++;
            for (; cD < ED.length && !ED[cD].hasResult();) cD++;
            let mD = aD == DD.length,
              kD = cD == ED.length;
            if (mD || kD) return mD == kD;
            if (DD[aD++].result != ED[cD++].result) return !1
          }
        }(cD, this.active) || kD ? mD = HD.build(cD, ED, this.id, mD, aD, kD) : mD && mD.disabled && !cD.some((DD => DD.isPending)) && (mD = null), !mD && cD.every((DD => !DD.isPending)) && cD.some((DD => DD.hasResult())) && (cD = cD.map((DD => DD.hasResult() ? new XD(DD.source, 0) : DD)));
        for (let TD of DD.effects) TD.is(PD) && (mD = mD && mD.setSelected(TD.value, this.id));
        return cD == this.active && mD == this.open ? this : new QD(cD, this.id, mD)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? rD : qD
      }
    }
    const rD = {
        "aria-autocomplete": "list"
      },
      qD = {};

    function BD(DD, ED) {
      let aD = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": DD
      };
      return ED > -1 && (aD["aria-activedescendant"] = DD + "-" + ED), aD
    }
    const JD = [];

    function RD(DD, ED) {
      if (DD.isUserEvent("input.complete")) {
        let aD = DD.annotation(SD);
        if (aD && ED.activateOnCompletion(aD)) return 12
      }
      let aD = DD.isUserEvent("input.type");
      return aD && ED.activateOnTyping ? 5 : aD ? 1 : DD.isUserEvent("delete.backward") ? 2 : DD.selection ? 8 : DD.docChanged ? 16 : 0
    }
    class XD {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = DD, this.state = ED, this.explicit = aD
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(DD, ED) {
        let aD = RD(DD, ED),
          cD = this;
        (8 & aD || 16 & aD && this.touches(DD)) && (cD = new XD(cD.source, 0)), 4 & aD && 0 == cD.state && (cD = new XD(this.source, 1)), cD = cD.updateFor(DD, aD);
        for (let mD of DD.effects)
          if (mD.is(VD)) cD = new XD(cD.source, 1, mD.value);
          else if (mD.is(eD)) cD = new XD(cD.source, 0);
        else if (mD.is(LD))
          for (let DD of mD.value) DD.source == cD.source && (cD = DD);
        return cD
      }
      updateFor(DD, ED) {
        return this.map(DD.changes)
      }
      map(DD) {
        return this
      }
      touches(DD) {
        return DD.changes.touchesRange(uD(DD.state))
      }
    }
    class oD extends XD {
      constructor(DD, ED, aD, cD, mD, kD) {
        super(DD, 3, ED), this.limit = aD, this.result = cD, this.from = mD, this.to = kD
      }
      hasResult() {
        return !0
      }
      updateFor(DD, ED) {
        var aD;
        if (!(3 & ED)) return this.map(DD.changes);
        let cD = this.result;
        cD.map && !DD.changes.empty && (cD = cD.map(cD, DD.changes));
        let mD = DD.changes.mapPos(this.from),
          kD = DD.changes.mapPos(this.to, 1),
          vD = uD(DD.state);
        if (vD > kD || !cD || 2 & ED && (uD(DD.startState) == this.from || vD < this.limit)) return new XD(this.source, 4 & ED ? 1 : 0);
        let nD = DD.changes.mapPos(this.limit);
        return function(DD, ED, aD, cD) {
          if (!DD) return !1;
          let mD = ED.sliceDoc(aD, cD);
          return "function" == typeof DD ? DD(mD, aD, cD, ED) : yD(DD, !0).test(mD)
        }(cD.validFor, DD.state, mD, kD) ? new oD(this.source, this.explicit, nD, cD, mD, kD) : cD.update && (cD = cD.update(cD, mD, kD, new TD(DD.state, vD, !1))) ? new oD(this.source, this.explicit, nD, cD, cD.from, null !== (aD = cD.to) && void 0 !== aD ? aD : uD(DD.state)) : new XD(this.source, 1, this.explicit)
      }
      map(DD) {
        if (DD.empty) return this;
        return (this.result.map ? this.result.map(this.result, DD) : this.result) ? new oD(this.source, this.explicit, DD.mapPos(this.limit), this.result, DD.mapPos(this.from), DD.mapPos(this.to, 1)) : new XD(this.source, 0)
      }
      touches(DD) {
        return DD.changes.touchesRange(this.from, this.to)
      }
    }
    const LD = cD.E.define({
        map: (DD, ED) => DD.map((DD => DD.map(ED)))
      }),
      xD = cD.F.define({
        create: () => QD.start(),
        update: (DD, ED) => DD.update(ED),
        provide: DD => [mD.cb.from(DD, (DD => DD.tooltip)), mD.e.contentAttributes.from(DD, (DD => DD.attrs))]
      });

    function iD(DD, ED) {
      const aD = ED.completion.apply || ED.completion.label;
      let cD = DD.state.field(xD).active.find((DD => DD.source == ED.source));
      return cD instanceof oD && ("string" == typeof aD ? DD.dispatch({
        ...CD(DD.state, aD, cD.from, cD.to),
        annotations: SD.of(ED.completion)
      }) : aD(DD, ED.completion, cD.from, cD.to), !0)
    }
    const zD = tD(xD, iD);

    function fD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return aD => {
        let cD = aD.state.field(xD, !1);
        if (!cD || !cD.open || cD.open.disabled || Date.now() - cD.open.timestamp < aD.state.facet(wD).interactionDelay) return !1;
        let kD, TD = 1;
        "page" == ED && (kD = (0, mD.y)(aD, cD.open.tooltip)) && (TD = Math.max(2, Math.floor(kD.dom.offsetHeight / kD.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: vD
        } = cD.open.options, nD = cD.open.selected > -1 ? cD.open.selected + TD * (DD ? 1 : -1) : DD ? 0 : vD - 1;
        return nD < 0 ? nD = "page" == ED ? 0 : vD - 1 : nD >= vD && (nD = "page" == ED ? vD - 1 : 0), aD.dispatch({
          effects: PD.of(nD)
        }), !0
      }
    }
    const lD = DD => !!DD.state.field(xD, !1) && (DD.dispatch({
      effects: VD.of(!0)
    }), !0);
    class hD {
      constructor(DD, ED) {
        this.active = DD, this.context = ED, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const YD = mD.k.fromClass(class {
        constructor(DD) {
          this.view = DD, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let ED of DD.state.field(xD).active) ED.isPending && this.startQuery(ED)
        }
        update(DD) {
          let ED = DD.state.field(xD),
            aD = DD.state.facet(wD);
          if (!DD.selectionSet && !DD.docChanged && DD.startState.field(xD) == ED) return;
          let cD = DD.transactions.some((DD => {
            let ED = RD(DD, aD);
            return 8 & ED || (DD.selection || DD.docChanged) && !(3 & ED)
          }));
          for (let vD = 0; vD < this.running.length; vD++) {
            let ED = this.running[vD];
            if (cD || ED.context.abortOnDocChange && DD.docChanged || ED.updates.length + DD.transactions.length > 50 && Date.now() - ED.time > 1e3) {
              for (let DD of ED.context.abortListeners) try {
                DD()
              } catch (TD) {
                (0, mD.S)(this.view.state, TD)
              }
              ED.context.abortListeners = null, this.running.splice(vD--, 1)
            } else ED.updates.push(...DD.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), DD.transactions.some((DD => DD.effects.some((DD => DD.is(VD))))) && (this.pendingStart = !0);
          let kD = this.pendingStart ? 50 : aD.activateOnTypingDelay;
          if (this.debounceUpdate = ED.active.some((DD => DD.isPending && !this.running.some((ED => ED.active.source == DD.source)))) ? setTimeout((() => this.startUpdate()), kD) : -1, 0 != this.composing)
            for (let mD of DD.transactions) mD.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && mD.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: DD
          } = this.view, ED = DD.field(xD);
          for (let aD of ED.active) aD.isPending && !this.running.some((DD => DD.active.source == aD.source)) && this.startQuery(aD);
          this.running.length && ED.open && ED.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(wD).updateSyncTime))
        }
        startQuery(DD) {
          let {
            state: ED
          } = this.view, aD = uD(ED), cD = new TD(ED, aD, DD.explicit, this.view), kD = new hD(DD, cD);
          this.running.push(kD), Promise.resolve(DD.source(cD)).then((DD => {
            kD.context.aborted || (kD.done = DD || null, this.scheduleAccept())
          }), (DD => {
            this.view.dispatch({
              effects: eD.of(null)
            }), (0, mD.S)(this.view.state, DD)
          }))
        }
        scheduleAccept() {
          this.running.every((DD => void 0 !== DD.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(wD).updateSyncTime))
        }
        accept() {
          var DD;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let ED = [],
            aD = this.view.state.facet(wD),
            cD = this.view.state.field(xD);
          for (let mD = 0; mD < this.running.length; mD++) {
            let kD = this.running[mD];
            if (void 0 === kD.done) continue;
            if (this.running.splice(mD--, 1), kD.done) {
              let cD = uD(kD.updates.length ? kD.updates[0].startState : this.view.state),
                mD = Math.min(cD, kD.done.from + (kD.active.explicit ? 0 : 1)),
                TD = new oD(kD.active.source, kD.active.explicit, mD, kD.done, kD.done.from, null !== (DD = kD.done.to) && void 0 !== DD ? DD : cD);
              for (let DD of kD.updates) TD = TD.update(DD, aD);
              if (TD.hasResult()) {
                ED.push(TD);
                continue
              }
            }
            let TD = cD.active.find((DD => DD.source == kD.active.source));
            if (TD && TD.isPending)
              if (null == kD.done) {
                let DD = new XD(kD.active.source, 0);
                for (let ED of kD.updates) DD = DD.update(ED, aD);
                DD.isPending || ED.push(DD)
              } else this.startQuery(TD)
          }(ED.length || cD.open && cD.open.disabled) && this.view.dispatch({
            effects: LD.of(ED)
          })
        }
      }, {
        eventHandlers: {
          blur(DD) {
            let ED = this.view.state.field(xD, !1);
            if (ED && ED.tooltip && this.view.state.facet(wD).closeOnBlur) {
              let aD = ED.open && (0, mD.y)(this.view, ED.open.tooltip);
              aD && aD.dom.contains(DD.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: eD.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: VD.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      UD = "object" == typeof navigator && /Win/.test(navigator.platform),
      pD = cD.u.highest(mD.e.domEventHandlers({
        keydown(DD, ED) {
          let aD = ED.state.field(xD, !1);
          if (!aD || !aD.open || aD.open.disabled || aD.open.selected < 0 || DD.key.length > 1 || DD.ctrlKey && (!UD || !DD.altKey) || DD.metaKey) return !1;
          let cD = aD.open.options[aD.open.selected],
            mD = aD.active.find((DD => DD.source == cD.source)),
            kD = cD.completion.commitCharacters || mD.result.commitCharacters;
          return kD && kD.indexOf(DD.key) > -1 && iD(ED, cD), !1
        }
      })),
      gD = mD.e.baseTheme({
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
    class ZD {
      constructor(DD, ED, aD, cD) {
        this.field = DD, this.line = ED, this.from = aD, this.to = cD
      }
    }
    class OD {
      constructor(DD, ED, aD) {
        this.field = DD, this.from = ED, this.to = aD
      }
      map(DD) {
        let ED = DD.mapPos(this.from, -1, cD.t.TrackDel),
          aD = DD.mapPos(this.to, 1, cD.t.TrackDel);
        return null == ED || null == aD ? null : new OD(this.field, ED, aD)
      }
    }
    class dD {
      constructor(DD, ED) {
        this.lines = DD, this.fieldPositions = ED
      }
      instantiate(DD, ED) {
        let aD = [],
          cD = [ED],
          mD = DD.doc.lineAt(ED),
          TD = /^\s*/.exec(mD.text)[0];
        for (let nD of this.lines) {
          if (aD.length) {
            let aD = TD,
              mD = /^\t*/.exec(nD)[0].length;
            for (let ED = 0; ED < mD; ED++) aD += DD.facet(kD.gb);
            cD.push(ED + aD.length - mD), nD = aD + nD.slice(mD)
          }
          aD.push(nD), ED += nD.length + 1
        }
        let vD = this.fieldPositions.map((DD => new OD(DD.field, cD[DD.line] + DD.from, cD[DD.line] + DD.to)));
        return {
          text: aD,
          zy: vD
        }
      }
      static parse(DD) {
        let ED, aD = [],
          cD = [],
          mD = [];
        for (let kD of DD.split(/\r\n?|\n/)) {
          for (; ED = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(kD);) {
            let DD = ED[1] ? +ED[1] : null,
              TD = ED[2] || ED[3] || "",
              vD = -1,
              nD = TD.replace(/\\[{}]/g, (DD => DD[1]));
            for (let ED = 0; ED < aD.length; ED++)(null != DD ? aD[ED].seq == DD : nD && aD[ED].name == nD) && (vD = ED);
            if (vD < 0) {
              let ED = 0;
              for (; ED < aD.length && (null == DD || null != aD[ED].seq && aD[ED].seq < DD);) ED++;
              aD.splice(ED, 0, {
                seq: DD,
                name: nD
              }), vD = ED;
              for (let DD of mD) DD.field >= vD && DD.field++
            }
            for (let aD of mD)
              if (aD.line == cD.length && aD.from > ED.index) {
                let DD = ED[2] ? 3 + (ED[1] || "").length : 2;
                aD.from -= DD, aD.to -= DD
              } mD.push(new ZD(vD, cD.length, ED.index, ED.index + nD.length)), kD = kD.slice(0, ED.index) + TD + kD.slice(ED.index + ED[0].length)
          }
          kD = kD.replace(/\\([{}])/g, ((DD, ED, aD) => {
            for (let kD of mD) kD.line == cD.length && kD.from > aD && (kD.from--, kD.to--);
            return ED
          })), cD.push(kD)
        }
        return new dD(cD, mD)
      }
    }
    let DE = mD.b.widget({
        widget: new class extends mD.n {
          toDOM() {
            let DD = document.createElement("span");
            return DD.className = "cm-snippetFieldPosition", DD
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      EE = mD.b.mark({
        class: "cm-snippetField"
      });
    class aE {
      constructor(DD, ED) {
        this.zy = DD, this.active = ED, this.deco = mD.b.set(DD.map((DD => (DD.from == DD.to ? DE : EE).range(DD.from, DD.to))), !0)
      }
      map(DD) {
        let ED = [];
        for (let aD of this.zy) {
          let cD = aD.map(DD);
          if (!cD) return null;
          ED.push(cD)
        }
        return new aE(ED, this.active)
      }
      selectionInsideField(DD) {
        return DD.zy.every((DD => this.zy.some((ED => ED.field == this.active && ED.from <= DD.from && ED.to >= DD.to))))
      }
    }
    const cE = cD.E.define({
        map: (DD, ED) => DD && DD.map(ED)
      }),
      mE = cD.E.define(),
      kE = cD.F.define({
        create: () => null,
        update(DD, ED) {
          for (let aD of ED.effects) {
            if (aD.is(cE)) return aD.value;
            if (aD.is(mE) && DD) return new aE(DD.zy, aD.value)
          }
          return DD && ED.docChanged && (DD = DD.map(ED.changes)), DD && ED.selection && !DD.selectionInsideField(ED.selection) && (DD = null), DD
        },
        provide: DD => mD.e.AE.from(DD, (DD => DD ? DD.deco : mD.b.none))
      });

    function TE(DD, ED) {
      return cD.n.create(DD.filter((DD => DD.field == ED)).map((DD => cD.n.range(DD.from, DD.to))))
    }

    function vE(DD) {
      let ED = dD.parse(DD);
      return (DD, aD, mD, kD) => {
        let {
          text: TD,
          zy: vD
        } = ED.instantiate(DD.state, mD), {
          main: nD
        } = DD.state.selection, sD = {
          changes: {
            from: mD,
            to: kD == nD.from ? nD.to : kD,
            insert: cD.H.of(TD)
          },
          scrollIntoView: !0,
          annotations: aD ? [SD.of(aD), cD.J.userEvent.of("input.complete")] : void 0
        };
        if (vD.length && (sD.selection = TE(vD, 0)), vD.some((DD => DD.field > 0))) {
          let ED = new aE(vD, 0),
            aD = sD.effects = [cE.of(ED)];
          void 0 === DD.state.field(kE, !1) && aD.push(cD.E.appendConfig.of([kE, uE, SE, gD]))
        }
        DD.dispatch(DD.state.update(sD))
      }
    }

    function nE(DD) {
      return ED => {
        let {
          state: aD,
          dispatch: cD
        } = ED, mD = aD.field(kE, !1);
        if (!mD || DD < 0 && 0 == mD.active) return !1;
        let kD = mD.active + DD,
          TD = DD > 0 && !mD.zy.some((ED => ED.field == kD + DD));
        return cD(aD.update({
          selection: TE(mD.zy, kD),
          effects: cE.of(TD ? null : new aE(mD.zy, kD)),
          scrollIntoView: !0
        })), !0
      }
    }
    const sE = [{
        key: "Tab",
        run: nE(1),
        shift: nE(-1)
      }, {
        key: "Escape",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD;
          return !!ED.field(kE, !1) && (aD(ED.update({
            effects: cE.of(null)
          })), !0)
        }
      }],
      IE = cD.p.define({
        combine: DD => DD.length ? DD[0] : sE
      }),
      uE = cD.u.highest(mD.M.compute([IE], (DD => DD.facet(IE))));

    function yE(DD, ED) {
      return {
        ...ED,
        apply: vE(DD)
      }
    }
    const SE = mD.e.domEventHandlers({
      mousedown(DD, ED) {
        let aD, cD = ED.state.field(kE, !1);
        if (!cD || null == (aD = ED.posAtCoords({
            x: DD.clientX,
            y: DD.clientY
          }))) return !1;
        let mD = cD.zy.find((DD => DD.from <= aD && DD.to >= aD));
        return !(!mD || mD.field == cD.active) && (ED.dispatch({
          selection: TE(cD.zy, mD.field),
          effects: cE.of(cD.zy.some((DD => DD.field > mD.field)) ? new aE(cD.zy, mD.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const CE = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      FE = cD.E.define({
        map(DD, ED) {
          let aD = ED.mapPos(DD, -1, cD.t.TrackAfter);
          return null == aD ? void 0 : aD
        }
      }),
      jE = new class extends cD.A {};
    jE.startSide = 1, jE.endSide = -1;
    const VE = cD.F.define({
      create: () => cD.z.empty,
      update(DD, ED) {
        if (DD = DD.map(ED.changes), ED.selection) {
          let aD = ED.state.doc.lineAt(ED.selection.main.head);
          DD = DD.update({
            filter: DD => DD >= aD.from && DD <= aD.to
          })
        }
        for (let aD of ED.effects) aD.is(FE) && (DD = DD.update({
          add: [jE.range(aD.value, aD.value + 1)]
        }));
        return DD
      }
    });

    function eE() {
      return [AE, VE]
    }
    const bE = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function WE(DD) {
      for (let ED = 0; ED < 16; ED += 2)
        if (bE.charCodeAt(ED) == DD) return bE.charAt(ED + 1);
      return (0, cD.bb)(DD < 128 ? DD : DD + 1)
    }

    function wE(DD, ED) {
      return DD.languageDataAt("closeBrackets", ED)[0] || CE
    }
    const ME = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      AE = mD.e.inputHandler.of(((DD, ED, aD, mD) => {
        if ((ME ? DD.composing : DD.compositionStarted) || DD.state.readOnly) return !1;
        let kD = DD.state.selection.main;
        if (mD.length > 2 || 2 == mD.length && 1 == (0, cD.O)((0, cD.L)(mD, 0)) || ED != kD.from || aD != kD.to) return !1;
        let TD = function(DD, ED) {
          let aD = wE(DD, DD.selection.main.head),
            mD = aD.brackets || CE.brackets;
          for (let kD of mD) {
            let TD = WE((0, cD.L)(kD, 0));
            if (ED == kD) return TD == kD ? HE(DD, kD, mD.indexOf(kD + kD + kD) > -1, aD) : tE(DD, kD, TD, aD.before || CE.before);
            if (ED == TD && NE(DD, DD.selection.main.from)) return KE(DD, kD, TD)
          }
          return null
        }(DD.state, mD);
        return !!TD && (DD.dispatch(TD), !0)
      })),
      PE = [{
        key: "Backspace",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD;
          if (ED.readOnly) return !1;
          let mD = wE(ED, ED.selection.main.head).brackets || CE.brackets,
            kD = null,
            TD = ED.changeByRange((DD => {
              if (DD.empty) {
                let aD = function(DD, ED) {
                  let aD = DD.sliceString(ED - 2, ED);
                  return (0, cD.O)((0, cD.L)(aD, 0)) == aD.length ? aD : aD.slice(1)
                }(ED.doc, DD.head);
                for (let kD of mD)
                  if (kD == aD && GE(ED.doc, DD.head) == WE((0, cD.L)(kD, 0))) return {
                    changes: {
                      from: DD.head - kD.length,
                      to: DD.head + kD.length
                    },
                    range: cD.n.cursor(DD.head - kD.length)
                  }
              }
              return {
                range: kD = DD
              }
            }));
          return kD || aD(ED.update(TD, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !kD
        }
      }];

    function NE(DD, ED) {
      let aD = !1;
      return DD.field(VE).between(0, DD.doc.length, (DD => {
        DD == ED && (aD = !0)
      })), aD
    }

    function GE(DD, ED) {
      let aD = DD.sliceString(ED, ED + 2);
      return aD.slice(0, (0, cD.O)((0, cD.L)(aD, 0)))
    }

    function tE(DD, ED, aD, mD) {
      let kD = null,
        TD = DD.changeByRange((TD => {
          if (!TD.empty) return {
            changes: [{
              insert: ED,
              from: TD.from
            }, {
              insert: aD,
              from: TD.to
            }],
            effects: FE.of(TD.to + ED.length),
            range: cD.n.range(TD.anchor + ED.length, TD.head + ED.length)
          };
          let vD = GE(DD.doc, TD.head);
          return !vD || /\s/.test(vD) || mD.indexOf(vD) > -1 ? {
            changes: {
              insert: ED + aD,
              from: TD.head
            },
            effects: FE.of(TD.head + ED.length),
            range: cD.n.cursor(TD.head + ED.length)
          } : {
            range: kD = TD
          }
        }));
      return kD ? null : DD.update(TD, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function KE(DD, ED, aD) {
      let mD = null,
        kD = DD.changeByRange((ED => ED.empty && GE(DD.doc, ED.head) == aD ? {
          changes: {
            from: ED.head,
            to: ED.head + aD.length,
            insert: aD
          },
          range: cD.n.cursor(ED.head + aD.length)
        } : mD = {
          range: ED
        }));
      return mD ? null : DD.update(kD, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function HE(DD, ED, aD, mD) {
      let TD = mD.stringPrefixes || CE.stringPrefixes,
        vD = null,
        nD = DD.changeByRange((mD => {
          if (!mD.empty) return {
            changes: [{
              insert: ED,
              from: mD.from
            }, {
              insert: ED,
              from: mD.to
            }],
            effects: FE.of(mD.to + ED.length),
            range: cD.n.range(mD.anchor + ED.length, mD.head + ED.length)
          };
          let nD, sD = mD.head,
            ID = GE(DD.doc, sD);
          if (ID == ED) {
            if (QE(DD, sD)) return {
              changes: {
                insert: ED + ED,
                from: sD
              },
              effects: FE.of(sD + ED.length),
              range: cD.n.cursor(sD + ED.length)
            };
            if (NE(DD, sD)) {
              let mD = aD && DD.sliceDoc(sD, sD + 3 * ED.length) == ED + ED + ED ? ED + ED + ED : ED;
              return {
                changes: {
                  from: sD,
                  to: sD + mD.length,
                  insert: mD
                },
                range: cD.n.cursor(sD + mD.length)
              }
            }
          } else {
            if (aD && DD.sliceDoc(sD - 2 * ED.length, sD) == ED + ED && (nD = rE(DD, sD - 2 * ED.length, TD)) > -1 && QE(DD, nD)) return {
              changes: {
                insert: ED + ED + ED + ED,
                from: sD
              },
              effects: FE.of(sD + ED.length),
              range: cD.n.cursor(sD + ED.length)
            };
            if (DD.charCategorizer(sD)(ID) != cD.j.Word && rE(DD, sD, TD) > -1 && ! function(DD, ED, aD, cD) {
                let mD = (0, kD.ub)(DD).resolveInner(ED, -1),
                  TD = cD.reduce(((DD, ED) => Math.max(DD, ED.length)), 0);
                for (let kD = 0; kD < 5; kD++) {
                  let kD = DD.sliceDoc(mD.from, Math.min(mD.to, mD.from + aD.length + TD)),
                    vD = kD.indexOf(aD);
                  if (!vD || vD > -1 && cD.indexOf(kD.slice(0, vD)) > -1) {
                    let ED = mD.firstChild;
                    for (; ED && ED.from == mD.from && ED.to - ED.from > aD.length + vD;) {
                      if (DD.sliceDoc(ED.to - aD.length, ED.to) == aD) return !1;
                      ED = ED.firstChild
                    }
                    return !0
                  }
                  let nD = mD.to == ED && mD.parent;
                  if (!nD) break;
                  mD = nD
                }
                return !1
              }(DD, sD, ED, TD)) return {
              changes: {
                insert: ED + ED,
                from: sD
              },
              effects: FE.of(sD + ED.length),
              range: cD.n.cursor(sD + ED.length)
            }
          }
          return {
            range: vD = mD
          }
        }));
      return vD ? null : DD.update(nD, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function QE(DD, ED) {
      let aD = (0, kD.ub)(DD).resolveInner(ED + 1);
      return aD.parent && aD.from == ED
    }

    function rE(DD, ED, aD) {
      let mD = DD.charCategorizer(ED);
      if (mD(DD.sliceDoc(ED - 1, ED)) != cD.j.Word) return ED;
      for (let kD of aD) {
        let aD = ED - kD.length;
        if (DD.sliceDoc(aD, ED) == kD && mD(DD.sliceDoc(aD - 1, aD)) != cD.j.Word) return aD
      }
      return -1
    }

    function qE() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [pD, xD, wD.of(DD), YD, JE, gD]
    }
    const BE = [{
        key: "Ctrl-Space",
        run: lD
      }, {
        mac: "Alt-`",
        run: lD
      }, {
        mac: "Alt-i",
        run: lD
      }, {
        key: "Escape",
        run: DD => {
          let ED = DD.state.field(xD, !1);
          return !(!ED || !ED.active.some((DD => 0 != DD.state))) && (DD.dispatch({
            effects: eD.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: fD(!0)
      }, {
        key: "ArrowUp",
        run: fD(!1)
      }, {
        key: "PageDown",
        run: fD(!0, "page")
      }, {
        key: "PageUp",
        run: fD(!1, "page")
      }, {
        key: "Enter",
        run: DD => {
          let ED = DD.state.field(xD, !1);
          return !(DD.state.readOnly || !ED || !ED.open || ED.open.selected < 0 || ED.open.disabled || Date.now() - ED.open.timestamp < DD.state.facet(wD).interactionDelay) && iD(DD, ED.open.options[ED.open.selected])
        }
      }],
      JE = cD.u.highest(mD.M.computeN([wD], (DD => DD.facet(wD).defaultKeymap ? [BE] : [])))
  },
  55651: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => sD,
      g: () => yD,
      k: () => ID,
      o: () => uD
    });
    var cD = aD(55517);
    class mD {
      constructor(DD, ED, aD, cD) {
        this.origin = DD, this.changes = ED, this.effects = aD, this.clientID = cD
      }
    }
    class kD {
      constructor(DD, ED) {
        this.version = DD, this.unconfirmed = ED
      }
    }
    const TD = cD.p.define({
        combine(DD) {
          let ED = (0, cD.Q)(DD, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: DD => DD
          });
          return null == ED.clientID && (ED.clientID = DD.length && DD[0].generatedID || ""), ED
        }
      }),
      vD = cD.e.define(),
      nD = cD.F.define({
        create: DD => new kD(DD.facet(TD).startVersion, []),
        update(DD, ED) {
          let aD = ED.annotation(vD);
          if (aD) return aD;
          let {
            sharedEffects: cD,
            clientID: nD
          } = ED.startState.facet(TD), sD = cD(ED);
          return sD.length || !ED.changes.empty ? new kD(DD.version, DD.unconfirmed.concat(new mD(ED, ED.changes, sD, nD))) : DD
        }
      });

    function sD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [nD, TD.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, DD))]
    }

    function ID(DD, ED) {
      let {
        version: aD,
        unconfirmed: sD
      } = DD.field(nD), {
        clientID: ID
      } = DD.facet(TD);
      aD += ED.length;
      let uD = [],
        yD = null,
        SD = 0;
      for (let mD of ED) {
        let DD = SD < sD.length ? sD[SD] : null;
        DD && DD.clientID == mD.clientID ? (yD && (yD = yD.map(DD.changes, !0)), uD = cD.E.mapEffects(uD, mD.changes), SD++) : (uD = cD.E.mapEffects(uD, mD.changes), mD.effects && (uD = uD.concat(mD.effects)), yD = yD ? yD.compose(mD.changes) : mD.changes)
      }
      if (SD && (sD = sD.slice(SD)), sD.length && (yD && (sD = sD.map((DD => {
          let ED = DD.changes.map(yD);
          return yD = yD.map(DD.changes, !0), new mD(DD.origin, ED, cD.E.mapEffects(DD.effects, yD), ID)
        }))), uD.length)) {
        let DD = sD.reduce(((DD, ED) => DD.compose(ED.changes)), cD.ChangeSet.empty(sD[0].changes.length));
        uD = cD.E.mapEffects(uD, DD)
      }
      return yD ? DD.update({
        changes: yD,
        effects: uD,
        annotations: [cD.J.addToHistory.of(!1), cD.J.remote.of(!0), vD.of(new kD(aD, sD))],
        filter: !1
      }) : DD.update({
        annotations: [vD.of(new kD(aD, sD))]
      })
    }

    function uD(DD) {
      return DD.field(nD).unconfirmed
    }

    function yD(DD) {
      return DD.field(nD).version
    }
  },
  55560: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => FE
    });
    var cD = aD(55549);
    class mD {
      constructor(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
        let sD = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          ID = arguments.length > 10 ? arguments[10] : void 0;
        this.p = DD, this.stack = ED, this.state = aD, this.reducePos = cD, this.pos = mD, this.score = kD, this.buffer = TD, this.bufferBase = vD, this.curContext = nD, this.lookAhead = sD, this.parent = ID
      }
      toString() {
        return `[${this.stack.filter(((DD,ED)=>ED%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          cD = DD.parser.context;
        return new mD(DD, [], ED, aD, aD, 0, [], 0, cD ? new kD(cD, cD.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(DD, ED) {
        this.stack.push(this.state, ED, this.bufferBase + this.buffer.length), this.state = DD
      }
      reduce(DD) {
        var ED;
        let aD = DD >> 19,
          cD = 65535 & DD,
          {
            parser: mD
          } = this.p,
          kD = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          TD = mD.dynamicPrecedence(cD);
        if (TD && (this.score += TD), 0 == aD) return this.pushState(mD.getGoto(this.state, cD, !0), this.reducePos), cD < mD.minRepeatTerm && this.storeNode(cD, this.reducePos, this.reducePos, kD ? 8 : 4, !0), void this.reduceContext(cD, this.reducePos);
        let vD = this.stack.length - 3 * (aD - 1) - (262144 & DD ? 6 : 0),
          nD = vD ? this.stack[vD - 2] : this.p.zy[0].from,
          sD = this.reducePos - nD;
        sD >= 2e3 && !(null === (ED = this.p.parser.nodeSet.types[cD]) || void 0 === ED ? void 0 : ED.isAnonymous) && (nD == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = sD) : this.p.lastBigReductionSize < sD && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = nD, this.p.lastBigReductionSize = sD));
        let ID = vD ? this.stack[vD - 1] : 0,
          uD = this.bufferBase + this.buffer.length - ID;
        if (cD < mD.minRepeatTerm || 131072 & DD) {
          let DD = mD.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(cD, nD, DD, uD + 4, !0)
        }
        if (262144 & DD) this.state = this.stack[vD];
        else {
          let DD = this.stack[vD - 3];
          this.state = mD.getGoto(DD, cD, !0)
        }
        for (; this.stack.length > vD;) this.stack.pop();
        this.reduceContext(cD, nD)
      }
      storeNode(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          mD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == DD && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let DD = this,
            cD = this.buffer.length;
          if (0 == cD && DD.parent && (cD = DD.bufferBase - DD.parent.bufferBase, DD = DD.parent), cD > 0 && 0 == DD.buffer[cD - 4] && DD.buffer[cD - 1] > -1) {
            if (ED == aD) return;
            if (DD.buffer[cD - 2] >= ED) return void(DD.buffer[cD - 2] = aD)
          }
        }
        if (mD && this.pos != aD) {
          let mD = this.buffer.length;
          if (mD > 0 && (0 != this.buffer[mD - 4] || this.buffer[mD - 1] < 0)) {
            let DD = !1;
            for (let ED = mD; ED > 0 && this.buffer[ED - 2] > aD; ED -= 4)
              if (this.buffer[ED - 1] >= 0) {
                DD = !0;
                break
              } if (DD)
              for (; mD > 0 && this.buffer[mD - 2] > aD;) this.buffer[mD] = this.buffer[mD - 4], this.buffer[mD + 1] = this.buffer[mD - 3], this.buffer[mD + 2] = this.buffer[mD - 2], this.buffer[mD + 3] = this.buffer[mD - 1], mD -= 4, cD > 4 && (cD -= 4)
          }
          this.buffer[mD] = DD, this.buffer[mD + 1] = ED, this.buffer[mD + 2] = aD, this.buffer[mD + 3] = cD
        } else this.buffer.push(DD, ED, aD, cD)
      }
      shift(DD, ED, aD, cD) {
        if (131072 & DD) this.pushState(65535 & DD, this.pos);
        else if (0 == (262144 & DD)) {
          let mD = DD,
            {
              parser: kD
            } = this.p;
          this.pos = cD;
          let TD = kD.stateFlag(mD, 1);
          !TD && (cD > aD || ED <= kD.maxNode) && (this.reducePos = cD), this.pushState(mD, TD ? aD : Math.min(aD, this.reducePos)), this.shiftContext(ED, aD), ED <= kD.maxNode && this.buffer.push(ED, aD, cD, 4)
        } else this.pos = cD, this.shiftContext(ED, aD), ED <= this.p.parser.maxNode && this.buffer.push(ED, aD, cD, 4)
      }
      apply(DD, ED, aD, cD) {
        65536 & DD ? this.reduce(DD) : this.shift(DD, ED, aD, cD)
      }
      useNode(DD, ED) {
        let aD = this.p.reused.length - 1;
        (aD < 0 || this.p.reused[aD] != DD) && (this.p.reused.push(DD), aD++);
        let cD = this.pos;
        this.reducePos = this.pos = cD + DD.length, this.pushState(ED, cD), this.buffer.push(aD, cD, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, DD, this, this.p.stream.reset(this.pos - DD.length)))
      }
      split() {
        let DD = this,
          ED = DD.buffer.length;
        for (; ED > 0 && DD.buffer[ED - 2] > DD.reducePos;) ED -= 4;
        let aD = DD.buffer.slice(ED),
          cD = DD.bufferBase + ED;
        for (; DD && cD == DD.bufferBase;) DD = DD.parent;
        return new mD(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, aD, cD, this.curContext, this.lookAhead, DD)
      }
      recoverByDelete(DD, ED) {
        let aD = DD <= this.p.parser.maxNode;
        aD && this.storeNode(DD, this.pos, ED, 4), this.storeNode(0, this.pos, ED, aD ? 8 : 4), this.pos = this.reducePos = ED, this.score -= 190
      }
      canShift(DD) {
        for (let ED = new TD(this);;) {
          let aD = this.p.parser.stateSlot(ED.state, 4) || this.p.parser.hasAction(ED.state, DD);
          if (0 == aD) return !1;
          if (0 == (65536 & aD)) return !0;
          ED.reduce(aD)
        }
      }
      recoverByInsert(DD) {
        if (this.stack.length >= 300) return [];
        let ED = this.p.parser.nextStates(this.state);
        if (ED.length > 8 || this.stack.length >= 120) {
          let aD = [];
          for (let cD, mD = 0; mD < ED.length; mD += 2)(cD = ED[mD + 1]) != this.state && this.p.parser.hasAction(cD, DD) && aD.push(ED[mD], cD);
          if (this.stack.length < 120)
            for (let DD = 0; aD.length < 8 && DD < ED.length; DD += 2) {
              let cD = ED[DD + 1];
              aD.some(((DD, ED) => 1 & ED && DD == cD)) || aD.push(ED[DD], cD)
            }
          ED = aD
        }
        let aD = [];
        for (let cD = 0; cD < ED.length && aD.length < 4; cD += 2) {
          let DD = ED[cD + 1];
          if (DD == this.state) continue;
          let mD = this.split();
          mD.pushState(DD, this.pos), mD.storeNode(0, mD.pos, mD.pos, 4, !0), mD.shiftContext(ED[cD], this.pos), mD.reducePos = this.pos, mD.score -= 200, aD.push(mD)
        }
        return aD
      }
      forceReduce() {
        let {
          parser: DD
        } = this.p, ED = DD.stateSlot(this.state, 5);
        if (0 == (65536 & ED)) return !1;
        if (!DD.validAction(this.state, ED)) {
          let aD = ED >> 19,
            cD = 65535 & ED,
            mD = this.stack.length - 3 * aD;
          if (mD < 0 || DD.getGoto(this.stack[mD], cD, !1) < 0) {
            let DD = this.findForcedReduction();
            if (null == DD) return !1;
            ED = DD
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(ED), !0
      }
      findForcedReduction() {
        let {
          parser: DD
        } = this.p, ED = [], aD = (cD, mD) => {
          if (!ED.includes(cD)) return ED.push(cD), DD.allActions(cD, (ED => {
            if (393216 & ED);
            else if (65536 & ED) {
              let aD = (ED >> 19) - mD;
              if (aD > 1) {
                let cD = 65535 & ED,
                  mD = this.stack.length - 3 * aD;
                if (mD >= 0 && DD.getGoto(this.stack[mD], cD, !1) >= 0) return aD << 19 | 65536 | cD
              }
            } else {
              let DD = aD(ED, mD + 1);
              if (null != DD) return DD
            }
          }))
        };
        return aD(this.state, 0)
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
          parser: DD
        } = this.p;
        return 65535 == DD.data[DD.stateSlot(this.state, 1)] && !DD.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(DD) {
        if (this.state != DD.state || this.stack.length != DD.stack.length) return !1;
        for (let ED = 0; ED < this.stack.length; ED += 3)
          if (this.stack[ED] != DD.stack[ED]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(DD) {
        return this.p.parser.dialect.flags[DD]
      }
      shiftContext(DD, ED) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, DD, this, this.p.stream.reset(ED)))
      }
      reduceContext(DD, ED) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, DD, this, this.p.stream.reset(ED)))
      }
      emitContext() {
        let DD = this.buffer.length - 1;
        (DD < 0 || -3 != this.buffer[DD]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let DD = this.buffer.length - 1;
        (DD < 0 || -4 != this.buffer[DD]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(DD) {
        if (DD != this.curContext.context) {
          let ED = new kD(this.curContext.tracker, DD);
          ED.hash != this.curContext.hash && this.emitContext(), this.curContext = ED
        }
      }
      setLookAhead(DD) {
        return !(DD <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = DD, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class kD {
      constructor(DD, ED) {
        this.tracker = DD, this.context = ED, this.hash = DD.strict ? DD.hash(ED) : 0
      }
    }
    class TD {
      constructor(DD) {
        this.start = DD, this.state = DD.state, this.stack = DD.stack, this.base = this.stack.length
      }
      reduce(DD) {
        let ED = 65535 & DD,
          aD = DD >> 19;
        0 == aD ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (aD - 1);
        let cD = this.start.p.parser.getGoto(this.stack[this.base - 3], ED, !0);
        this.state = cD
      }
    }
    class vD {
      constructor(DD, ED, aD) {
        this.stack = DD, this.pos = ED, this.index = aD, this.buffer = DD.buffer, 0 == this.index && this.maybeNext()
      }
      static create(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.bufferBase + DD.buffer.length;
        return new vD(DD, ED, ED - DD.bufferBase)
      }
      maybeNext() {
        let DD = this.stack.parent;
        null != DD && (this.index = this.stack.bufferBase - DD.bufferBase, this.stack = DD, this.buffer = DD.buffer)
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
        return new vD(this.stack, this.pos, this.index)
      }
    }

    function nD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof DD) return DD;
      let aD = null;
      for (let cD = 0, mD = 0; cD < DD.length;) {
        let kD = 0;
        for (;;) {
          let ED = DD.charCodeAt(cD++),
            aD = !1;
          if (126 == ED) {
            kD = 65535;
            break
          }
          ED >= 92 && ED--, ED >= 34 && ED--;
          let mD = ED - 32;
          if (mD >= 46 && (mD -= 46, aD = !0), kD += mD, aD) break;
          kD *= 46
        }
        aD ? aD[mD++] = kD : aD = new ED(kD)
      }
      return aD
    }
    class sD {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const ID = new sD;
    class uD {
      constructor(DD, ED) {
        this.input = DD, this.zy = ED, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = ID, this.rangeIndex = 0, this.pos = this.chunkPos = ED[0].from, this.range = ED[0], this.end = ED[ED.length - 1].to, this.readNext()
      }
      resolveOffset(DD, ED) {
        let aD = this.range,
          cD = this.rangeIndex,
          mD = this.pos + DD;
        for (; mD < aD.from;) {
          if (!cD) return null;
          let DD = this.zy[--cD];
          mD -= aD.from - DD.to, aD = DD
        }
        for (; ED < 0 ? mD > aD.to : mD >= aD.to;) {
          if (cD == this.zy.length - 1) return null;
          let DD = this.zy[++cD];
          mD += DD.from - aD.to, aD = DD
        }
        return mD
      }
      clipPos(DD) {
        if (DD >= this.range.from && DD < this.range.to) return DD;
        for (let ED of this.zy)
          if (ED.to > DD) return Math.max(DD, ED.from);
        return this.end
      }
      peek(DD) {
        let ED, aD, cD = this.chunkOff + DD;
        if (cD >= 0 && cD < this.chunk.length) ED = this.pos + DD, aD = this.chunk.charCodeAt(cD);
        else {
          let cD = this.resolveOffset(DD, 1);
          if (null == cD) return -1;
          if (ED = cD, ED >= this.chunk2Pos && ED < this.chunk2Pos + this.chunk2.length) aD = this.chunk2.charCodeAt(ED - this.chunk2Pos);
          else {
            let DD = this.rangeIndex,
              cD = this.range;
            for (; cD.to <= ED;) cD = this.zy[++DD];
            this.chunk2 = this.input.chunk(this.chunk2Pos = ED), ED + this.chunk2.length > cD.to && (this.chunk2 = this.chunk2.slice(0, cD.to - ED)), aD = this.chunk2.charCodeAt(0)
          }
        }
        return ED >= this.token.lookAhead && (this.token.lookAhead = ED + 1), aD
      }
      acceptToken(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aD = ED ? this.resolveOffset(ED, -1) : this.pos;
        if (null == aD || aD < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = DD, this.token.end = aD
      }
      acceptTokenTo(DD, ED) {
        this.token.value = DD, this.token.end = ED
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: DD,
            chunkPos: ED
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = DD, this.chunk2Pos = ED, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let DD = this.input.chunk(this.pos),
            ED = this.pos + DD.length;
          this.chunk = ED > this.range.to ? DD.slice(0, this.range.to - this.pos) : DD, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += DD; this.pos + DD >= this.range.to;) {
          if (this.rangeIndex == this.zy.length - 1) return this.setDone();
          DD -= this.range.to - this.pos, this.range = this.zy[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += DD, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.zy[this.rangeIndex = this.zy.length - 1], this.chunk = "", this.next = -1
      }
      reset(DD, ED) {
        if (ED ? (this.token = ED, ED.start = DD, ED.lookAhead = DD + 1, ED.value = ED.extended = -1) : this.token = ID, this.pos != DD) {
          if (this.pos = DD, DD == this.end) return this.setDone(), this;
          for (; DD < this.range.from;) this.range = this.zy[--this.rangeIndex];
          for (; DD >= this.range.to;) this.range = this.zy[++this.rangeIndex];
          DD >= this.chunkPos && DD < this.chunkPos + this.chunk.length ? this.chunkOff = DD - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(DD, ED) {
        if (DD >= this.chunkPos && ED <= this.chunkPos + this.chunk.length) return this.chunk.slice(DD - this.chunkPos, ED - this.chunkPos);
        if (DD >= this.chunk2Pos && ED <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(DD - this.chunk2Pos, ED - this.chunk2Pos);
        if (DD >= this.range.from && ED <= this.range.to) return this.input.read(DD, ED);
        let aD = "";
        for (let cD of this.zy) {
          if (cD.from >= ED) break;
          cD.to > DD && (aD += this.input.read(Math.max(cD.from, DD), Math.min(cD.to, ED)))
        }
        return aD
      }
    }
    class yD {
      constructor(DD, ED) {
        this.data = DD, this.id = ED
      }
      token(DD, ED) {
        let {
          parser: aD
        } = ED.p;
        FD(this.data, DD, ED, this.id, aD.data, aD.tokenPrecTable)
      }
    }
    yD.prototype.contextual = yD.prototype.fallback = yD.prototype.extend = !1;
    class SD {
      constructor(DD, ED, aD) {
        this.precTable = ED, this.elseToken = aD, this.data = "string" == typeof DD ? nD(DD) : DD
      }
      token(DD, ED) {
        let aD = DD.pos,
          cD = 0;
        for (;;) {
          let aD = DD.next < 0,
            mD = DD.resolveOffset(1, 1);
          if (FD(this.data, DD, ED, 0, this.data, this.precTable), DD.token.value > -1) break;
          if (null == this.elseToken) return;
          if (aD || cD++, null == mD) break;
          DD.reset(mD, DD.token)
        }
        cD && (DD.reset(aD, DD.token), DD.acceptToken(this.elseToken, cD))
      }
    }
    SD.prototype.contextual = yD.prototype.fallback = yD.prototype.extend = !1;
    class CD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = DD, this.contextual = !!ED.contextual, this.fallback = !!ED.fallback, this.extend = !!ED.extend
      }
    }

    function FD(DD, ED, aD, cD, mD, kD) {
      let TD = 0,
        vD = 1 << cD,
        {
          dialect: nD
        } = aD.p.parser;
      DD: for (; 0 != (vD & DD[TD]);) {
        let aD = DD[TD + 1];
        for (let uD = TD + 3; uD < aD; uD += 2)
          if ((DD[uD + 1] & vD) > 0) {
            let aD = DD[uD];
            if (nD.allows(aD) && (-1 == ED.token.value || ED.token.value == aD || VD(aD, ED.token.value, mD, kD))) {
              ED.acceptToken(aD);
              break
            }
          } let cD = ED.next,
          sD = 0,
          ID = DD[TD + 2];
        if (!(ED.next < 0 && ID > sD && 65535 == DD[aD + 3 * ID - 3])) {
          for (; sD < ID;) {
            let mD = sD + ID >> 1,
              kD = aD + mD + (mD << 1),
              vD = DD[kD],
              nD = DD[kD + 1] || 65536;
            if (cD < vD) ID = mD;
            else {
              if (!(cD >= nD)) {
                TD = DD[kD + 2], ED.advance();
                continue DD
              }
              sD = mD + 1
            }
          }
          break
        }
        TD = DD[aD + 3 * ID - 1]
      }
    }

    function jD(DD, ED, aD) {
      for (let cD, mD = ED; 65535 != (cD = DD[mD]); mD++)
        if (cD == aD) return mD - ED;
      return -1
    }

    function VD(DD, ED, aD, cD) {
      let mD = jD(aD, cD, ED);
      return mD < 0 || jD(aD, cD, DD) < mD
    }
    const eD = "undefined" != typeof process && {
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
    let bD = null;

    function WD(DD, ED, aD) {
      let mD = DD.cursor(cD.f.IncludeAnonymous);
      for (mD.moveTo(ED);;)
        if (!(aD < 0 ? mD.childBefore(ED) : mD.childAfter(ED)))
          for (;;) {
            if ((aD < 0 ? mD.to < ED : mD.from > ED) && !mD.type.isError) return aD < 0 ? Math.max(0, Math.min(mD.to - 1, ED - 25)) : Math.min(DD.length, Math.max(mD.from + 1, ED + 25));
            if (aD < 0 ? mD.prevSibling() : mD.nextSibling()) break;
            if (!mD.parent()) return aD < 0 ? 0 : DD.length
          }
    }
    class wD {
      constructor(DD, ED) {
        this.fragments = DD, this.nodeSet = ED, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let DD = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (DD) {
          for (this.safeFrom = DD.openStart ? WD(DD.tree, DD.from + DD.offset, 1) - DD.offset : DD.from, this.safeTo = DD.openEnd ? WD(DD.tree, DD.to + DD.offset, -1) - DD.offset : DD.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(DD.tree), this.start.push(-DD.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(DD) {
        if (DD < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= DD;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let ED = this.trees.length - 1;
          if (ED < 0) return this.nextFragment(), null;
          let aD = this.trees[ED],
            mD = this.index[ED];
          if (mD == aD.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let kD = aD.children[mD],
            TD = this.start[ED] + aD.positions[mD];
          if (TD > DD) return this.nextStart = TD, null;
          if (kD instanceof cD.w) {
            if (TD == DD) {
              if (TD < this.safeFrom) return null;
              let DD = TD + kD.length;
              if (DD <= this.safeTo) {
                let ED = kD.prop(cD.h.lookAhead);
                if (!ED || DD + ED < this.fragment.to) return kD
              }
            }
            this.index[ED]++, TD + kD.length >= Math.max(this.safeFrom, DD) && (this.trees.push(kD), this.start.push(TD), this.index.push(0))
          } else this.index[ED]++, this.nextStart = TD + kD.length
        }
      }
    }
    class MD {
      constructor(DD, ED) {
        this.stream = ED, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = DD.tokenizers.map((DD => new sD))
      }
      getActions(DD) {
        let ED = 0,
          aD = null,
          {
            parser: cD
          } = DD.p,
          {
            tokenizers: mD
          } = cD,
          kD = cD.stateSlot(DD.state, 3),
          TD = DD.curContext ? DD.curContext.hash : 0,
          vD = 0;
        for (let nD = 0; nD < mD.length; nD++) {
          if (0 == (1 << nD & kD)) continue;
          let cD = mD[nD],
            sD = this.tokens[nD];
          if ((!aD || cD.fallback) && ((cD.contextual || sD.start != DD.pos || sD.mask != kD || sD.context != TD) && (this.updateCachedToken(sD, cD, DD), sD.mask = kD, sD.context = TD), sD.lookAhead > sD.end + 25 && (vD = Math.max(sD.lookAhead, vD)), 0 != sD.value)) {
            let mD = ED;
            if (sD.extended > -1 && (ED = this.addActions(DD, sD.extended, sD.end, ED)), ED = this.addActions(DD, sD.value, sD.end, ED), !cD.extend && (aD = sD, ED > mD)) break
          }
        }
        for (; this.actions.length > ED;) this.actions.pop();
        return vD && DD.setLookAhead(vD), aD || DD.pos != this.stream.end || (aD = new sD, aD.value = DD.p.parser.eofTerm, aD.start = aD.end = DD.pos, ED = this.addActions(DD, aD.value, aD.end, ED)), this.mainToken = aD, this.actions
      }
      getMainToken(DD) {
        if (this.mainToken) return this.mainToken;
        let ED = new sD,
          {
            pos: aD,
            p: cD
          } = DD;
        return ED.start = aD, ED.end = Math.min(aD + 1, cD.stream.end), ED.value = aD == cD.stream.end ? cD.parser.eofTerm : 0, ED
      }
      updateCachedToken(DD, ED, aD) {
        let cD = this.stream.clipPos(aD.pos);
        if (ED.token(this.stream.reset(cD, DD), aD), DD.value > -1) {
          let {
            parser: ED
          } = aD.p;
          for (let cD = 0; cD < ED.specialized.length; cD++)
            if (ED.specialized[cD] == DD.value) {
              let mD = ED.specializers[cD](this.stream.read(DD.start, DD.end), aD);
              if (mD >= 0 && aD.p.parser.dialect.allows(mD >> 1)) {
                0 == (1 & mD) ? DD.value = mD >> 1 : DD.extended = mD >> 1;
                break
              }
            }
        } else DD.value = 0, DD.end = this.stream.clipPos(cD + 1)
      }
      putAction(DD, ED, aD, cD) {
        for (let mD = 0; mD < cD; mD += 3)
          if (this.actions[mD] == DD) return cD;
        return this.actions[cD++] = DD, this.actions[cD++] = ED, this.actions[cD++] = aD, cD
      }
      addActions(DD, ED, aD, cD) {
        let {
          state: mD
        } = DD, {
          parser: kD
        } = DD.p, {
          data: TD
        } = kD;
        for (let vD = 0; vD < 2; vD++)
          for (let DD = kD.stateSlot(mD, vD ? 2 : 1);; DD += 3) {
            if (65535 == TD[DD]) {
              if (1 != TD[DD + 1]) {
                0 == cD && 2 == TD[DD + 1] && (cD = this.putAction(KD(TD, DD + 2), ED, aD, cD));
                break
              }
              DD = KD(TD, DD + 2)
            }
            TD[DD] == ED && (cD = this.putAction(KD(TD, DD + 1), ED, aD, cD))
          }
        return cD
      }
    }
    class AD {
      constructor(DD, ED, aD, cD) {
        this.parser = DD, this.input = ED, this.zy = cD, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new uD(ED, cD), this.tokens = new MD(DD, this.stream), this.topTerm = DD.top[1];
        let {
          from: kD
        } = cD[0];
        this.stacks = [mD.start(this, DD.top[0], kD)], this.fragments = aD.length && this.stream.end - kD > 4 * DD.bufferLength ? new wD(aD, DD.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let DD, ED, aD = this.stacks,
          cD = this.minStackPos,
          mD = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == aD.length) {
          let [DD] = aD;
          for (; DD.forceReduce() && DD.stack.length && DD.stack[DD.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let kD = 0; kD < aD.length; kD++) {
          let TD = aD[kD];
          for (;;) {
            if (this.tokens.mainToken = null, TD.pos > cD) mD.push(TD);
            else {
              if (this.advanceStack(TD, mD, aD)) continue;
              {
                DD || (DD = [], ED = []), DD.push(TD);
                let aD = this.tokens.getMainToken(TD);
                ED.push(aD.value, aD.end)
              }
            }
            break
          }
        }
        if (!mD.length) {
          let ED = DD && function(DD) {
            let ED = null;
            for (let aD of DD) {
              let DD = aD.p.stoppedAt;
              (aD.pos == aD.p.stream.end || null != DD && aD.pos > DD) && aD.p.parser.stateFlag(aD.state, 2) && (!ED || ED.score < aD.score) && (ED = aD)
            }
            return ED
          }(DD);
          if (ED) return eD && console.log("Finish with " + this.stackID(ED)), this.stackToTree(ED);
          if (this.parser.strict) throw eD && DD && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + cD);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && DD) {
          let aD = null != this.stoppedAt && DD[0].pos > this.stoppedAt ? DD[0] : this.runRecovery(DD, ED, mD);
          if (aD) return eD && console.log("Force-finish " + this.stackID(aD)), this.stackToTree(aD.forceAll())
        }
        if (this.recovering) {
          let DD = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (mD.length > DD)
            for (mD.sort(((DD, ED) => ED.score - DD.score)); mD.length > DD;) mD.pop();
          mD.some((DD => DD.reducePos > cD)) && this.recovering--
        } else if (mD.length > 1) {
          DD: for (let DD = 0; DD < mD.length - 1; DD++) {
            let ED = mD[DD];
            for (let aD = DD + 1; aD < mD.length; aD++) {
              let cD = mD[aD];
              if (ED.sameState(cD) || ED.buffer.length > 500 && cD.buffer.length > 500) {
                if (!((ED.score - cD.score || ED.buffer.length - cD.buffer.length) > 0)) {
                  mD.splice(DD--, 1);
                  continue DD
                }
                mD.splice(aD--, 1)
              }
            }
          }
          mD.length > 12 && (mD.sort(((DD, ED) => ED.score - DD.score)), mD.splice(12, mD.length - 12))
        }
        this.minStackPos = mD[0].pos;
        for (let kD = 1; kD < mD.length; kD++) mD[kD].pos < this.minStackPos && (this.minStackPos = mD[kD].pos);
        return null
      }
      stopAt(DD) {
        if (null != this.stoppedAt && this.stoppedAt < DD) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = DD
      }
      advanceStack(DD, ED, aD) {
        let mD = DD.pos,
          {
            parser: kD
          } = this,
          TD = eD ? this.stackID(DD) + " -> " : "";
        if (null != this.stoppedAt && mD > this.stoppedAt) return DD.forceReduce() ? DD : null;
        if (this.fragments) {
          let ED = DD.curContext && DD.curContext.tracker.strict,
            aD = ED ? DD.curContext.hash : 0;
          for (let vD = this.fragments.nodeAt(mD); vD;) {
            let mD = this.parser.nodeSet.types[vD.type.id] == vD.type ? kD.getGoto(DD.state, vD.type.id) : -1;
            if (mD > -1 && vD.length && (!ED || (vD.prop(cD.h.contextHash) || 0) == aD)) return DD.useNode(vD, mD), eD && console.log(TD + this.stackID(DD) + ` (via reuse of ${kD.getName(vD.type.id)})`), !0;
            if (!(vD instanceof cD.w) || 0 == vD.children.length || vD.positions[0] > 0) break;
            let nD = vD.children[0];
            if (!(nD instanceof cD.w && 0 == vD.positions[0])) break;
            vD = nD
          }
        }
        let vD = kD.stateSlot(DD.state, 4);
        if (vD > 0) return DD.reduce(vD), eD && console.log(TD + this.stackID(DD) + ` (via always-reduce ${kD.getName(65535&vD)})`), !0;
        if (DD.stack.length >= 8400)
          for (; DD.stack.length > 6e3 && DD.forceReduce(););
        let nD = this.tokens.getActions(DD);
        for (let cD = 0; cD < nD.length;) {
          let vD = nD[cD++],
            sD = nD[cD++],
            ID = nD[cD++],
            uD = cD == nD.length || !aD,
            yD = uD ? DD : DD.split(),
            SD = this.tokens.mainToken;
          if (yD.apply(vD, sD, SD ? SD.start : yD.pos, ID), eD && console.log(TD + this.stackID(yD) + ` (via ${0==(65536&vD)?"shift":`reduce of ${kD.getName(65535&vD)}`} for ${kD.getName(sD)} @ ${mD}${yD==DD?"":", split"})`), uD) return !0;
          yD.pos > mD ? ED.push(yD) : aD.push(yD)
        }
        return !1
      }
      advanceFully(DD, ED) {
        let aD = DD.pos;
        for (;;) {
          if (!this.advanceStack(DD, null, null)) return !1;
          if (DD.pos > aD) return PD(DD, ED), !0
        }
      }
      runRecovery(DD, ED, aD) {
        let cD = null,
          mD = !1;
        for (let kD = 0; kD < DD.length; kD++) {
          let TD = DD[kD],
            vD = ED[kD << 1],
            nD = ED[1 + (kD << 1)],
            sD = eD ? this.stackID(TD) + " -> " : "";
          if (TD.deadEnd) {
            if (mD) continue;
            if (mD = !0, TD.restart(), eD && console.log(sD + this.stackID(TD) + " (restarted)"), this.advanceFully(TD, aD)) continue
          }
          let ID = TD.split(),
            uD = sD;
          for (let DD = 0; DD < 10 && ID.forceReduce(); DD++) {
            if (eD && console.log(uD + this.stackID(ID) + " (via force-reduce)"), this.advanceFully(ID, aD)) break;
            eD && (uD = this.stackID(ID) + " -> ")
          }
          for (let DD of TD.recoverByInsert(vD)) eD && console.log(sD + this.stackID(DD) + " (via recover-insert)"), this.advanceFully(DD, aD);
          this.stream.end > TD.pos ? (nD == TD.pos && (nD++, vD = 0), TD.recoverByDelete(vD, nD), eD && console.log(sD + this.stackID(TD) + ` (via recover-delete ${this.parser.getName(vD)})`), PD(TD, aD)) : (!cD || cD.score < ID.score) && (cD = ID)
        }
        return cD
      }
      stackToTree(DD) {
        return DD.close(), cD.w.build({
          buffer: vD.create(DD),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.zy[0].from,
          length: DD.pos - this.zy[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(DD) {
        let ED = (bD || (bD = new WeakMap)).get(DD);
        return ED || bD.set(DD, ED = String.fromCodePoint(this.nextStackID++)), ED + DD
      }
    }

    function PD(DD, ED) {
      for (let aD = 0; aD < ED.length; aD++) {
        let cD = ED[aD];
        if (cD.pos == DD.pos && cD.sameState(DD)) return void(ED[aD].score < DD.score && (ED[aD] = DD))
      }
      ED.push(DD)
    }
    class ND {
      constructor(DD, ED, aD) {
        this.source = DD, this.flags = ED, this.disabled = aD
      }
      allows(DD) {
        return !this.disabled || 0 == this.disabled[DD]
      }
    }
    const GD = DD => DD;
    class tD extends cD.t {
      constructor(DD) {
        if (super(), this.wrappers = [], 14 != DD.version) throw new RangeError(`Parser version (${DD.version}) doesn't match runtime version (14)`);
        let ED = DD.nodeNames.split(" ");
        this.minRepeatTerm = ED.length;
        for (let cD = 0; cD < DD.repeatNodeCount; cD++) ED.push("");
        let aD = Object.keys(DD.topRules).map((ED => DD.topRules[ED][1])),
          mD = [];
        for (let cD = 0; cD < ED.length; cD++) mD.push([]);

        function kD(DD, ED, aD) {
          mD[DD].push([ED, ED.deserialize(String(aD))])
        }
        if (DD.nodeProps)
          for (let vD of DD.nodeProps) {
            let DD = vD[0];
            "string" == typeof DD && (DD = cD.h[DD]);
            for (let ED = 1; ED < vD.length;) {
              let aD = vD[ED++];
              if (aD >= 0) kD(aD, DD, vD[ED++]);
              else {
                let cD = vD[ED + -aD];
                for (let mD = -aD; mD > 0; mD--) kD(vD[ED++], DD, cD);
                ED++
              }
            }
          }
        this.nodeSet = new cD.i(ED.map(((ED, kD) => cD.m.define({
          name: kD >= this.minRepeatTerm ? void 0 : ED,
          id: kD,
          props: mD[kD],
          top: aD.indexOf(kD) > -1,
          error: 0 == kD,
          skipped: DD.skippedNodes && DD.skippedNodes.indexOf(kD) > -1
        })))), DD.propSources && (this.nodeSet = this.nodeSet.extend(...DD.propSources)), this.strict = !1, this.bufferLength = cD.b;
        let TD = nD(DD.tokenData);
        this.context = DD.context, this.specializerSpecs = DD.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let cD = 0; cD < this.specializerSpecs.length; cD++) this.specialized[cD] = this.specializerSpecs[cD].term;
        this.specializers = this.specializerSpecs.map(HD), this.states = nD(DD.states, Uint32Array), this.data = nD(DD.stateData), this.goto = nD(DD.goto), this.maxTerm = DD.maxTerm, this.tokenizers = DD.tokenizers.map((DD => "number" == typeof DD ? new yD(TD, DD) : DD)), this.topRules = DD.topRules, this.dialects = DD.dialects || {}, this.dynamicPrecedences = DD.dynamicPrecedences || null, this.tokenPrecTable = DD.tokenPrec, this.termNames = DD.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(DD, ED, aD) {
        let cD = new AD(this, DD, ED, aD);
        for (let mD of this.wrappers) cD = mD(cD, DD, ED, aD);
        return cD
      }
      getGoto(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          cD = this.goto;
        if (ED >= cD[0]) return -1;
        for (let mD = cD[ED + 1];;) {
          let ED = cD[mD++],
            kD = 1 & ED,
            TD = cD[mD++];
          if (kD && aD) return TD;
          for (let aD = mD + (ED >> 1); mD < aD; mD++)
            if (cD[mD] == DD) return TD;
          if (kD) return -1
        }
      }
      hasAction(DD, ED) {
        let aD = this.data;
        for (let cD = 0; cD < 2; cD++)
          for (let mD, kD = this.stateSlot(DD, cD ? 2 : 1);; kD += 3) {
            if (65535 == (mD = aD[kD])) {
              if (1 != aD[kD + 1]) {
                if (2 == aD[kD + 1]) return KD(aD, kD + 2);
                break
              }
              mD = aD[kD = KD(aD, kD + 2)]
            }
            if (mD == ED || 0 == mD) return KD(aD, kD + 1)
          }
        return 0
      }
      stateSlot(DD, ED) {
        return this.states[6 * DD + ED]
      }
      stateFlag(DD, ED) {
        return (this.stateSlot(DD, 0) & ED) > 0
      }
      validAction(DD, ED) {
        return !!this.allActions(DD, (DD => DD == ED || null))
      }
      allActions(DD, ED) {
        let aD = this.stateSlot(DD, 4),
          cD = aD ? ED(aD) : void 0;
        for (let mD = this.stateSlot(DD, 1); null == cD; mD += 3) {
          if (65535 == this.data[mD]) {
            if (1 != this.data[mD + 1]) break;
            mD = KD(this.data, mD + 2)
          }
          cD = ED(KD(this.data, mD + 1))
        }
        return cD
      }
      nextStates(DD) {
        let ED = [];
        for (let aD = this.stateSlot(DD, 1);; aD += 3) {
          if (65535 == this.data[aD]) {
            if (1 != this.data[aD + 1]) break;
            aD = KD(this.data, aD + 2)
          }
          if (0 == (1 & this.data[aD + 2])) {
            let DD = this.data[aD + 1];
            ED.some(((ED, aD) => 1 & aD && ED == DD)) || ED.push(this.data[aD], DD)
          }
        }
        return ED
      }
      configure(DD) {
        let ED = Object.assign(Object.create(tD.prototype), this);
        if (DD.props && (ED.nodeSet = this.nodeSet.extend(...DD.props)), DD.top) {
          let aD = this.topRules[DD.top];
          if (!aD) throw new RangeError(`Invalid top rule name ${DD.top}`);
          ED.top = aD
        }
        return DD.tokenizers && (ED.tokenizers = this.tokenizers.map((ED => {
          let aD = DD.tokenizers.find((DD => DD.from == ED));
          return aD ? aD.to : ED
        }))), DD.specializers && (ED.specializers = this.specializers.slice(), ED.specializerSpecs = this.specializerSpecs.map(((aD, cD) => {
          let mD = DD.specializers.find((DD => DD.from == aD.external));
          if (!mD) return aD;
          let kD = Object.assign(Object.assign({}, aD), {
            external: mD.to
          });
          return ED.specializers[cD] = HD(kD), kD
        }))), DD.contextTracker && (ED.context = DD.contextTracker), DD.dialect && (ED.dialect = this.parseDialect(DD.dialect)), null != DD.strict && (ED.strict = DD.strict), DD.wrap && (ED.wrappers = ED.wrappers.concat(DD.wrap)), null != DD.bufferLength && (ED.bufferLength = DD.bufferLength), ED
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(DD) {
        return this.termNames ? this.termNames[DD] : String(DD <= this.maxNode && this.nodeSet.types[DD].name || DD)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(DD) {
        let ED = this.dynamicPrecedences;
        return null == ED ? 0 : ED[DD] || 0
      }
      parseDialect(DD) {
        let ED = Object.keys(this.dialects),
          aD = ED.map((() => !1));
        if (DD)
          for (let mD of DD.split(" ")) {
            let DD = ED.indexOf(mD);
            DD >= 0 && (aD[DD] = !0)
          }
        let cD = null;
        for (let mD = 0; mD < ED.length; mD++)
          if (!aD[mD])
            for (let DD, aD = this.dialects[ED[mD]]; 65535 != (DD = this.data[aD++]);)(cD || (cD = new Uint8Array(this.maxTerm + 1)))[DD] = 1;
        return new ND(DD, aD, cD)
      }
      static deserialize(DD) {
        return new tD(DD)
      }
    }

    function KD(DD, ED) {
      return DD[ED] | DD[ED + 1] << 16
    }

    function HD(DD) {
      if (DD.external) {
        let ED = DD.extend ? 1 : 0;
        return (aD, cD) => DD.external(aD, cD) << 1 | ED
      }
      return DD.get
    }
    var QD = aD(55552);
    const rD = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      qD = new class {
        constructor(DD) {
          this.start = DD.start, this.shift = DD.shift || GD, this.reduce = DD.reduce || GD, this.reuse = DD.reuse || GD, this.hash = DD.hash || (() => 0), this.strict = !1 !== DD.strict
        }
      }({
        start: !1,
        shift: (DD, ED) => 5 == ED || 6 == ED || 320 == ED ? DD : 321 == ED,
        strict: !1
      }),
      BD = new CD(((DD, ED) => {
        let {
          next: aD
        } = DD;
        (125 == aD || -1 == aD || ED.context) && DD.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      JD = new CD(((DD, ED) => {
        let aD, {
          next: cD
        } = DD;
        rD.indexOf(cD) > -1 || (47 != cD || 47 != (aD = DD.peek(1)) && 42 != aD) && (125 == cD || 59 == cD || -1 == cD || ED.context || DD.acceptToken(316))
      }), {
        contextual: !0
      }),
      RD = new CD(((DD, ED) => {
        91 != DD.next || ED.context || DD.acceptToken(317)
      }), {
        contextual: !0
      }),
      XD = new CD(((DD, ED) => {
        let {
          next: aD
        } = DD;
        if (43 == aD || 45 == aD) {
          if (DD.advance(), aD == DD.next) {
            DD.advance();
            let aD = !ED.context && ED.canShift(1);
            DD.acceptToken(aD ? 1 : 2)
          }
        } else 63 == aD && 46 == DD.peek(1) && (DD.advance(), DD.advance(), (DD.next < 48 || DD.next > 57) && DD.acceptToken(3))
      }), {
        contextual: !0
      });

    function oD(DD, ED) {
      return DD >= 65 && DD <= 90 || DD >= 97 && DD <= 122 || 95 == DD || DD >= 192 || !ED && DD >= 48 && DD <= 57
    }
    const LD = new CD(((DD, ED) => {
        if (60 != DD.next || !ED.dialectEnabled(0)) return;
        if (DD.advance(), 47 == DD.next) return;
        let aD = 0;
        for (; rD.indexOf(DD.next) > -1;) DD.advance(), aD++;
        if (oD(DD.next, !0)) {
          for (DD.advance(), aD++; oD(DD.next, !1);) DD.advance(), aD++;
          for (; rD.indexOf(DD.next) > -1;) DD.advance(), aD++;
          if (44 == DD.next) return;
          for (let ED = 0;; ED++) {
            if (7 == ED) {
              if (!oD(DD.next, !0)) return;
              break
            }
            if (DD.next != "extends".charCodeAt(ED)) break;
            DD.advance(), aD++
          }
        }
        DD.acceptToken(4, -aD)
      })),
      xD = (0, QD.e)({
        "get set async static": QD.j.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": QD.j.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": QD.j.operatorKeyword,
        "let var const using function class extends": QD.j.definitionKeyword,
        "import export from": QD.j.moduleKeyword,
        "with debugger new": QD.j.keyword,
        TemplateString: QD.j.special(QD.j.string),
        super: QD.j.atom,
        BooleanLiteral: QD.j.bool,
        this: QD.j.self,
        null: QD.j.null,
        Star: QD.j.modifier,
        VariableName: QD.j.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": QD.j.function(QD.j.variableName),
        VariableDefinition: QD.j.definition(QD.j.variableName),
        Label: QD.j.labelName,
        PropertyName: QD.j.propertyName,
        PrivatePropertyName: QD.j.special(QD.j.propertyName),
        "CallExpression/MemberExpression/PropertyName": QD.j.function(QD.j.propertyName),
        "FunctionDeclaration/VariableDefinition": QD.j.function(QD.j.definition(QD.j.variableName)),
        "ClassDeclaration/VariableDefinition": QD.j.definition(QD.j.className),
        "NewExpression/VariableName": QD.j.className,
        PropertyDefinition: QD.j.definition(QD.j.propertyName),
        PrivatePropertyDefinition: QD.j.definition(QD.j.special(QD.j.propertyName)),
        UpdateOp: QD.j.updateOperator,
        "LineComment Hashbang": QD.j.lineComment,
        BlockComment: QD.j.blockComment,
        Number: QD.j.number,
        String: QD.j.string,
        Escape: QD.j.escape,
        ArithOp: QD.j.arithmeticOperator,
        LogicOp: QD.j.logicOperator,
        BitOp: QD.j.bitwiseOperator,
        CompareOp: QD.j.compareOperator,
        RegExp: QD.j.regexp,
        Equals: QD.j.definitionOperator,
        Arrow: QD.j.function(QD.j.punctuation),
        ": Spread": QD.j.punctuation,
        "( )": QD.j.paren,
        "[ ]": QD.j.squareBracket,
        "{ }": QD.j.brace,
        "InterpolationStart InterpolationEnd": QD.j.special(QD.j.brace),
        ".": QD.j.derefOperator,
        ", ;": QD.j.separator,
        "@": QD.j.meta,
        TypeName: QD.j.typeName,
        TypeDefinition: QD.j.definition(QD.j.typeName),
        "type enum interface implements namespace module declare": QD.j.definitionKeyword,
        "abstract global Privacy readonly override": QD.j.modifier,
        "is keyof unique infer asserts": QD.j.operatorKeyword,
        JSXAttributeValue: QD.j.attributeValue,
        JSXText: QD.j.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": QD.j.angleBracket,
        "JSXIdentifier JSXNameSpacedName": QD.j.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": QD.j.attributeName,
        "JSXBuiltin/JSXIdentifier": QD.j.standard(QD.j.tagName)
      }),
      iD = {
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
      zD = {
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
      fD = {
        __proto__: null,
        "<": 193
      },
      lD = tD.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: qD,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [xD],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [JD, RD, XD, LD, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, BD, new SD("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new SD("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: DD => iD[DD] || -1
        }, {
          term: 343,
          get: DD => zD[DD] || -1
        }, {
          term: 95,
          get: DD => fD[DD] || -1
        }],
        tokenPrec: 15201
      });
    var hD = aD(55542),
      YD = aD(55517),
      UD = aD(55524),
      pD = aD(55508);
    const gD = [(0, pD.s)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, pD.s)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, pD.s)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, pD.s)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, pD.s)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, pD.s)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, pD.s)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, pD.s)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, pD.s)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, pD.s)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, pD.s)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      ZD = gD.concat([(0, pD.s)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, pD.s)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, pD.s)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      OD = new cD.p,
      dD = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function DE(DD) {
      return (ED, aD) => {
        let cD = ED.node.getChild("VariableDefinition");
        return cD && aD(cD, DD), !0
      }
    }
    const EE = ["FunctionDeclaration"],
      aE = {
        FunctionDeclaration: DE("function"),
        ClassDeclaration: DE("class"),
        ClassExpression: () => !0,
        EnumDeclaration: DE("constant"),
        TypeAliasDeclaration: DE("type"),
        NamespaceDeclaration: DE("namespace"),
        VariableDefinition(DD, ED) {
          DD.matchContext(EE) || ED(DD, "variable")
        },
        TypeDefinition(DD, ED) {
          ED(DD, "type")
        },
        __proto__: null
      };

    function cE(DD, ED) {
      let aD = OD.get(ED);
      if (aD) return aD;
      let mD = [],
        kD = !0;

      function TD(ED, aD) {
        let cD = DD.sliceString(ED.from, ED.to);
        mD.push({
          label: cD,
          type: aD
        })
      }
      return ED.cursor(cD.f.IncludeAnonymous).iterate((ED => {
        if (kD) kD = !1;
        else if (ED.name) {
          let DD = aE[ED.name];
          if (DD && DD(ED, TD) || dD.has(ED.name)) return !1
        } else if (ED.to - ED.from > 8192) {
          for (let aD of cE(DD, ED.node)) mD.push(aD);
          return !1
        }
      })), OD.set(ED, mD), mD
    }
    const mE = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      kE = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function TE(DD) {
      let ED = (0, hD.ub)(DD.state).resolveInner(DD.pos, -1);
      if (kE.indexOf(ED.name) > -1) return null;
      let aD = "VariableName" == ED.name || ED.to - ED.from < 20 && mE.test(DD.state.sliceDoc(ED.from, ED.to));
      if (!aD && !DD.explicit) return null;
      let cD = [];
      for (let mD = ED; mD; mD = mD.parent) dD.has(mD.name) && (cD = cD.concat(cE(DD.state.doc, mD)));
      return {
        options: cD,
        from: aD ? ED.from : DD.pos,
        validFor: mE
      }
    }
    const vE = hD.k.define({
        name: "javascript",
        parser: lD.configure({
          props: [hD.Y.add({
            IfStatement: (0, hD.t)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, hD.t)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: hD.G,
            SwitchBody: DD => {
              let ED = DD.textAfter,
                aD = /^\s*\}/.test(ED),
                cD = /^\s*(case|default)\b/.test(ED);
              return DD.baseIndent + (aD ? 0 : cD ? 1 : 2) * DD.unit
            },
            Block: (0, hD.E)({
              closing: "}"
            }),
            ArrowFunction: DD => DD.baseIndent + DD.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, hD.t)({
              except: /^\s*{/
            }),
            JSXElement(DD) {
              let ED = /^\s*<\//.test(DD.textAfter);
              return DD.lineIndent(DD.node.from) + (ED ? 0 : DD.unit)
            },
            JSXEscape(DD) {
              let ED = /\s*\}/.test(DD.textAfter);
              return DD.lineIndent(DD.node.from) + (ED ? 0 : DD.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": DD => DD.column(DD.node.from) + DD.unit
          }), hD.O.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": hD.K,
            BlockComment: DD => ({
              from: DD.from + 2,
              to: DD.to - 2
            }),
            JSXElement(DD) {
              let ED = DD.firstChild;
              if (!ED || "JSXSelfClosingTag" == ED.name) return null;
              let aD = DD.lastChild;
              return {
                from: ED.to,
                to: aD.type.isError ? DD.to : aD.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(DD) {
              var ED;
              let aD = null === (ED = DD.firstChild) || void 0 === ED ? void 0 : ED.nextSibling,
                cD = DD.lastChild;
              return !aD || aD.type.isError ? null : {
                from: aD.to,
                to: cD.type.isError ? DD.to : cD.from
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
      nE = {
        test: DD => /^JSX/.test(DD.name),
        facet: (0, hD.B)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      sE = vE.configure({
        dialect: "ts"
      }, "typescript"),
      IE = vE.configure({
        dialect: "jsx",
        props: [hD.lb.add((DD => DD.isTop ? [nE] : void 0))]
      }),
      uE = vE.configure({
        dialect: "jsx ts",
        props: [hD.lb.add((DD => DD.isTop ? [nE] : void 0))]
      }, "typescript");
    let yE = DD => ({
      label: DD,
      type: "keyword"
    });
    const SE = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(yE),
      CE = SE.concat(["declare", "implements", "private", "protected", "public"].map(yE));

    function FE() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        ED = DD.jsx ? DD.typescript ? uE : IE : DD.typescript ? sE : vE,
        aD = DD.typescript ? ZD.concat(CE) : gD.concat(SE);
      return new hD.o(ED, [vE.data.of({
        autocomplete: (0, pD.o)(kE, (0, pD.j)(aD))
      }), vE.data.of({
        autocomplete: TE
      }), DD.jsx ? eE : []])
    }

    function jE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DD.length;
      for (let cD = null === ED || void 0 === ED ? void 0 : ED.firstChild; cD; cD = cD.nextSibling)
        if ("JSXIdentifier" == cD.name || "JSXBuiltin" == cD.name || "JSXNamespacedName" == cD.name || "JSXMemberExpression" == cD.name) return DD.sliceString(cD.from, Math.min(cD.to, aD));
      return ""
    }
    const VE = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      eE = UD.e.inputHandler.of(((DD, ED, aD, cD, mD) => {
        if ((VE ? DD.composing : DD.compositionStarted) || DD.state.readOnly || ED != aD || ">" != cD && "/" != cD || !vE.isActiveAt(DD.state, ED, -1)) return !1;
        let kD = mD(),
          {
            state: TD
          } = kD,
          vD = TD.changeByRange((DD => {
            var ED;
            let aD, {
                head: mD
              } = DD,
              kD = (0, hD.ub)(TD).resolveInner(mD - 1, -1);
            if ("JSXStartTag" == kD.name && (kD = kD.parent), TD.doc.sliceString(mD - 1, mD) != cD || "JSXAttributeValue" == kD.name && kD.to > mD);
            else {
              if (">" == cD && "JSXFragmentTag" == kD.name) return {
                range: DD,
                changes: {
                  from: mD,
                  insert: "</>"
                }
              };
              if ("/" == cD && "JSXStartCloseTag" == kD.name) {
                let DD = kD.parent,
                  cD = DD.parent;
                if (cD && DD.from == mD - 2 && ((aD = jE(TD.doc, cD.firstChild, mD)) || "JSXFragmentTag" == (null === (ED = cD.firstChild) || void 0 === ED ? void 0 : ED.name))) {
                  let DD = `${aD}>`;
                  return {
                    range: YD.n.cursor(mD + DD.length, -1),
                    changes: {
                      from: mD,
                      insert: DD
                    }
                  }
                }
              } else if (">" == cD) {
                let ED = function(DD) {
                  for (;;) {
                    if ("JSXOpenTag" == DD.name || "JSXSelfClosingTag" == DD.name || "JSXFragmentTag" == DD.name) return DD;
                    if ("JSXEscape" == DD.name || !DD.parent) return null;
                    DD = DD.parent
                  }
                }(kD);
                if (ED && "JSXOpenTag" == ED.name && !/^\/?>|^<\//.test(TD.doc.sliceString(mD, mD + 2)) && (aD = jE(TD.doc, ED, mD))) return {
                  range: DD,
                  changes: {
                    from: mD,
                    insert: `</${aD}>`
                  }
                }
              }
            }
            return {
              range: DD
            }
          }));
        return !vD.changes.empty && (DD.dispatch([kD, TD.update(vD, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55542: (DD, ED, aD) => {
    aD.d(ED, {
      $: () => YD,
      B: () => ID,
      E: () => iD,
      G: () => fD,
      J: () => eE,
      K: () => gD,
      L: () => sE,
      O: () => pD,
      Q: () => VD,
      S: () => QD,
      W: () => qD,
      Y: () => JD,
      db: () => rD,
      e: () => WE,
      g: () => BD,
      gb: () => HD,
      jb: () => zE,
      k: () => CD,
      lb: () => uD,
      o: () => tD,
      pb: () => PE,
      q: () => oE,
      rb: () => jD,
      t: () => lD,
      ub: () => FD,
      x: () => tE
    });
    var cD, mD = aD(55549),
      kD = aD(55517),
      TD = aD(55524),
      vD = aD(55552),
      nD = aD(55528);
    const sD = new mD.h;

    function ID(DD) {
      return kD.p.define({
        combine: DD ? ED => ED.concat(DD) : void 0
      })
    }
    const uD = new mD.h;
    class yD {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = DD, this.name = cD, kD.o.prototype.hasOwnProperty("tree") || Object.defineProperty(kD.o.prototype, "tree", {
          get() {
            return FD(this)
          }
        }), this.parser = ED, this.extension = [GD.of(this), kD.o.languageData.of(((DD, ED, aD) => {
          let cD = SD(DD, ED, aD),
            mD = cD.type.prop(sD);
          if (!mD) return [];
          let kD = DD.facet(mD),
            TD = cD.type.prop(uD);
          if (TD) {
            let mD = cD.resolve(ED - cD.from, aD);
            for (let ED of TD)
              if (ED.test(mD, DD)) {
                let aD = DD.facet(ED.facet);
                return "replace" == ED.type ? aD : aD.concat(kD)
              }
          }
          return kD
        }))].concat(aD)
      }
      isActiveAt(DD, ED) {
        return SD(DD, ED, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(sD) == this.data
      }
      findRegions(DD) {
        let ED = DD.facet(GD);
        if ((null === ED || void 0 === ED ? void 0 : ED.data) == this.data) return [{
          from: 0,
          to: DD.doc.length
        }];
        if (!ED || !ED.allowsNesting) return [];
        let aD = [],
          cD = (DD, ED) => {
            if (DD.prop(sD) == this.data) return void aD.push({
              from: ED,
              to: ED + DD.length
            });
            let kD = DD.prop(mD.h.mounted);
            if (kD) {
              if (kD.tree.prop(sD) == this.data) {
                if (kD.overlay)
                  for (let DD of kD.overlay) aD.push({
                    from: DD.from + ED,
                    to: DD.to + ED
                  });
                else aD.push({
                  from: ED,
                  to: ED + DD.length
                });
                return
              }
              if (kD.overlay) {
                let DD = aD.length;
                if (cD(kD.tree, kD.overlay[0].from + ED), aD.length > DD) return
              }
            }
            for (let aD = 0; aD < DD.children.length; aD++) {
              let kD = DD.children[aD];
              kD instanceof mD.w && cD(kD, DD.positions[aD] + ED)
            }
          };
        return cD(FD(DD), 0), aD
      }
      get allowsNesting() {
        return !0
      }
    }

    function SD(DD, ED, aD) {
      let cD = DD.facet(GD),
        kD = FD(DD).topNode;
      if (!cD || cD.allowsNesting)
        for (let TD = kD; TD; TD = TD.enter(ED, aD, mD.f.ExcludeBuffers | mD.f.EnterBracketed)) TD.type.isTop && (kD = TD);
      return kD
    }
    yD.setState = kD.E.define();
    class CD extends yD {
      constructor(DD, ED, aD) {
        super(DD, ED, [], aD), this.parser = ED
      }
      static define(DD) {
        let ED = ID(DD.languageData);
        return new CD(ED, DD.parser.configure({
          props: [sD.add((DD => DD.isTop ? ED : void 0))]
        }), DD.name)
      }
      configure(DD, ED) {
        return new CD(this.data, this.parser.configure(DD), ED || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function FD(DD) {
      let ED = DD.field(yD.state, !1);
      return ED ? ED.tree : mD.w.empty
    }

    function jD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.doc.length;
      var aD;
      return (null === (aD = DD.field(yD.state, !1)) || void 0 === aD ? void 0 : aD.context.isDone(ED)) || !1
    }

    function VD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.viewport.to,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        cD = function(DD, ED) {
          let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var cD;
          let mD = null === (cD = DD.field(yD.state, !1)) || void 0 === cD ? void 0 : cD.context;
          if (!mD) return null;
          let kD = mD.viewport;
          mD.updateViewport({
            from: 0,
            to: ED
          });
          let TD = mD.isDone(ED) || mD.work(aD, ED) ? mD.tree : null;
          return mD.updateViewport(kD), TD
        }(DD.state, ED, aD);
      return cD != FD(DD.state) && DD.dispatch({}), !!cD
    }
    class eD {
      constructor(DD) {
        this.doc = DD, this.cursorPos = 0, this.string = "", this.cursor = DD.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(DD) {
        return this.string = this.cursor.next(DD - this.cursorPos).value, this.cursorPos = DD + this.string.length, this.cursorPos - this.string.length
      }
      chunk(DD) {
        return this.syncTo(DD), this.string
      }
      get lineChunks() {
        return !0
      }
      read(DD, ED) {
        let aD = this.cursorPos - this.string.length;
        return DD < aD || ED >= this.cursorPos ? this.doc.sliceString(DD, ED) : this.string.slice(DD - aD, ED - aD)
      }
    }
    let bD = null;
    class WD {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          cD = arguments.length > 3 ? arguments[3] : void 0,
          mD = arguments.length > 4 ? arguments[4] : void 0,
          kD = arguments.length > 5 ? arguments[5] : void 0,
          TD = arguments.length > 6 ? arguments[6] : void 0,
          vD = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = DD, this.state = ED, this.fragments = aD, this.tree = cD, this.treeLen = mD, this.viewport = kD, this.skipped = TD, this.scheduleOn = vD, this.parse = null, this.tempSkipped = []
      }
      static create(DD, ED, aD) {
        return new WD(DD, ED, [], mD.w.empty, 0, aD, [], null)
      }
      startParse() {
        return this.parser.startParse(new eD(this.state.doc), this.fragments)
      }
      work(DD, ED) {
        return null != ED && ED >= this.state.doc.length && (ED = void 0), this.tree != mD.w.empty && this.isDone(null !== ED && void 0 !== ED ? ED : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var aD;
          if ("number" == typeof DD) {
            let ED = Date.now() + DD;
            DD = () => Date.now() > ED
          }
          for (this.parse || (this.parse = this.startParse()), null != ED && (null == this.parse.stoppedAt || this.parse.stoppedAt > ED) && ED < this.state.doc.length && this.parse.stopAt(ED);;) {
            let cD = this.parse.advance();
            if (cD) {
              if (this.fragments = this.withoutTempSkipped(mD.u.addTree(cD, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (aD = this.parse.stoppedAt) && void 0 !== aD ? aD : this.state.doc.length, this.tree = cD, this.parse = null, !(this.treeLen < (null !== ED && void 0 !== ED ? ED : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (DD()) return !1
          }
        }))
      }
      takeTree() {
        let DD, ED;
        this.parse && (DD = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > DD) && this.parse.stopAt(DD), this.withContext((() => {
          for (; !(ED = this.parse.advance()););
        })), this.treeLen = DD, this.tree = ED, this.fragments = this.withoutTempSkipped(mD.u.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(DD) {
        let ED = bD;
        bD = this;
        try {
          return DD()
        } finally {
          bD = ED
        }
      }
      withoutTempSkipped(DD) {
        for (let ED; ED = this.tempSkipped.pop();) DD = wD(DD, ED.from, ED.to);
        return DD
      }
      changes(DD, ED) {
        let {
          fragments: aD,
          tree: cD,
          treeLen: kD,
          viewport: TD,
          skipped: vD
        } = this;
        if (this.takeTree(), !DD.empty) {
          let ED = [];
          if (DD.iterChangedRanges(((DD, aD, cD, mD) => ED.push({
              fromA: DD,
              toA: aD,
              fromB: cD,
              toB: mD
            }))), aD = mD.u.applyChanges(aD, ED), cD = mD.w.empty, kD = 0, TD = {
              from: DD.mapPos(TD.from, -1),
              to: DD.mapPos(TD.to, 1)
            }, this.skipped.length) {
            vD = [];
            for (let ED of this.skipped) {
              let aD = DD.mapPos(ED.from, 1),
                cD = DD.mapPos(ED.to, -1);
              aD < cD && vD.push({
                from: aD,
                to: cD
              })
            }
          }
        }
        return new WD(this.parser, ED, aD, cD, kD, TD, vD, this.scheduleOn)
      }
      updateViewport(DD) {
        if (this.viewport.from == DD.from && this.viewport.to == DD.to) return !1;
        this.viewport = DD;
        let ED = this.skipped.length;
        for (let aD = 0; aD < this.skipped.length; aD++) {
          let {
            from: ED,
            to: cD
          } = this.skipped[aD];
          ED < DD.to && cD > DD.from && (this.fragments = wD(this.fragments, ED, cD), this.skipped.splice(aD--, 1))
        }
        return !(this.skipped.length >= ED) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(DD, ED) {
        this.skipped.push({
          from: DD,
          to: ED
        })
      }
      static getSkippingParser(DD) {
        return new class extends mD.t {
          createParse(ED, aD, cD) {
            let kD = cD[0].from,
              TD = cD[cD.length - 1].to;
            return {
              parsedPos: kD,
              advance() {
                let ED = bD;
                if (ED) {
                  for (let DD of cD) ED.tempSkipped.push(DD);
                  DD && (ED.scheduleOn = ED.scheduleOn ? Promise.all([ED.scheduleOn, DD]) : DD)
                }
                return this.parsedPos = TD, new mD.w(mD.m.none, [], [], TD - kD)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(DD) {
        DD = Math.min(DD, this.state.doc.length);
        let ED = this.fragments;
        return this.treeLen >= DD && ED.length && 0 == ED[0].from && ED[0].to >= DD
      }
      static get() {
        return bD
      }
    }

    function wD(DD, ED, aD) {
      return mD.u.applyChanges(DD, [{
        fromA: ED,
        toA: aD,
        fromB: ED,
        toB: aD
      }])
    }
    class MD {
      constructor(DD) {
        this.context = DD, this.tree = DD.tree
      }
      apply(DD) {
        if (!DD.docChanged && this.tree == this.context.tree) return this;
        let ED = this.context.changes(DD.changes, DD.state),
          aD = this.context.treeLen == DD.startState.doc.length ? void 0 : Math.max(DD.changes.mapPos(this.context.treeLen), ED.viewport.to);
        return ED.work(20, aD) || ED.takeTree(), new MD(ED)
      }
      static init(DD) {
        let ED = Math.min(3e3, DD.doc.length),
          aD = WD.create(DD.facet(GD).parser, DD, {
            from: 0,
            to: ED
          });
        return aD.work(20, ED) || aD.takeTree(), new MD(aD)
      }
    }
    yD.state = kD.F.define({
      create: MD.init,
      update(DD, ED) {
        for (let aD of ED.effects)
          if (aD.is(yD.setState)) return aD.value;
        return ED.startState.facet(GD) != ED.state.facet(GD) ? MD.init(ED.state) : DD.apply(ED)
      }
    });
    let AD = DD => {
      let ED = setTimeout((() => DD()), 500);
      return () => clearTimeout(ED)
    };
    "undefined" != typeof requestIdleCallback && (AD = DD => {
      let ED = -1,
        aD = setTimeout((() => {
          ED = requestIdleCallback(DD, {
            timeout: 400
          })
        }), 100);
      return () => ED < 0 ? clearTimeout(aD) : cancelIdleCallback(ED)
    });
    const PD = "undefined" != typeof navigator && (null === (cD = navigator.scheduling) || void 0 === cD ? void 0 : cD.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      ND = TD.k.fromClass(class {
        constructor(DD) {
          this.view = DD, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(DD) {
          let ED = this.view.state.field(yD.state).context;
          (ED.updateViewport(DD.view.viewport) || this.view.viewport.to > ED.treeLen) && this.scheduleWork(), (DD.docChanged || DD.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(ED)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: DD
          } = this.view, ED = DD.field(yD.state);
          ED.tree == ED.context.tree && ED.context.isDone(DD.doc.length) || (this.working = AD(this.work))
        }
        work(DD) {
          this.working = null;
          let ED = Date.now();
          if (this.chunkEnd < ED && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = ED + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: aD,
            viewport: {
              to: cD
            }
          } = this.view, mD = aD.field(yD.state);
          if (mD.tree == mD.context.tree && mD.context.isDone(cD + 1e5)) return;
          let kD = Date.now() + Math.min(this.chunkBudget, 100, DD && !PD ? Math.max(25, DD.timeRemaining() - 5) : 1e9),
            TD = mD.context.treeLen < cD && aD.doc.length > cD + 1e3,
            vD = mD.context.work((() => PD && PD() || Date.now() > kD), cD + (TD ? 0 : 1e5));
          this.chunkBudget -= Date.now() - ED, (vD || this.chunkBudget <= 0) && (mD.context.takeTree(), this.view.dispatch({
            effects: yD.setState.of(new MD(mD.context))
          })), this.chunkBudget > 0 && (!vD || TD) && this.scheduleWork(), this.checkAsyncSchedule(mD.context)
        }
        checkAsyncSchedule(DD) {
          DD.scheduleOn && (this.workScheduled++, DD.scheduleOn.then((() => this.scheduleWork())).catch((DD => (0, TD.S)(this.view.state, DD))).then((() => this.workScheduled--)), DD.scheduleOn = null)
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
      GD = kD.p.define({
        combine: DD => DD.length ? DD[0] : null,
        enables: DD => [yD.state, ND, TD.e.contentAttributes.compute([DD], (ED => {
          let aD = ED.facet(DD);
          return aD && aD.name ? {
            "data-language": aD.name
          } : {}
        }))]
      });
    class tD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = DD, this.support = ED, this.extension = [DD, ED]
      }
    }
    const KD = kD.p.define(),
      HD = kD.p.define({
        combine: DD => {
          if (!DD.length) return "  ";
          let ED = DD[0];
          if (!ED || /\S/.test(ED) || Array.from(ED).some((DD => DD != ED[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(DD[0]));
          return ED
        }
      });

    function QD(DD) {
      let ED = DD.facet(HD);
      return 9 == ED.charCodeAt(0) ? DD.tabSize * ED.length : ED.length
    }

    function rD(DD, ED) {
      let aD = "",
        cD = DD.tabSize,
        mD = DD.facet(HD)[0];
      if ("\t" == mD) {
        for (; ED >= cD;) aD += "\t", ED -= cD;
        mD = " "
      }
      for (let kD = 0; kD < ED; kD++) aD += mD;
      return aD
    }

    function qD(DD, ED) {
      DD instanceof kD.o && (DD = new BD(DD));
      for (let cD of DD.state.facet(KD)) {
        let aD = cD(DD, ED);
        if (void 0 !== aD) return aD
      }
      let aD = FD(DD.state);
      return aD.length >= ED ? function(DD, ED, aD) {
        let cD = ED.resolveStack(aD),
          mD = ED.resolveInner(aD, -1).resolve(aD, 0).enterUnfinishedNodesBefore(aD);
        if (mD != cD.node) {
          let DD = [];
          for (let ED = mD; ED && !(ED.from < cD.node.from || ED.to > cD.node.to || ED.from == cD.node.from && ED.type == cD.node.type); ED = ED.parent) DD.push(ED);
          for (let ED = DD.length - 1; ED >= 0; ED--) cD = {
            node: DD[ED],
            next: cD
          }
        }
        return RD(cD, DD, aD)
      }(DD, aD, ED) : null
    }
    class BD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = DD, this.options = ED, this.unit = QD(DD)
      }
      lineAt(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          aD = this.state.doc.lineAt(DD),
          {
            simulateBreak: cD,
            simulateDoubleBreak: mD
          } = this.options;
        return null != cD && cD >= aD.from && cD <= aD.to ? mD && cD == DD ? {
          text: "",
          from: DD
        } : (ED < 0 ? cD < DD : cD <= DD) ? {
          text: aD.text.slice(cD - aD.from),
          from: cD
        } : {
          text: aD.text.slice(0, cD - aD.from),
          from: aD.from
        } : aD
      }
      textAfterPos(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && DD == this.options.simulateBreak) return "";
        let {
          text: aD,
          from: cD
        } = this.lineAt(DD, ED);
        return aD.slice(DD - cD, Math.min(aD.length, DD + 100 - cD))
      }
      column(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: aD,
            from: cD
          } = this.lineAt(DD, ED),
          mD = this.countColumn(aD, DD - cD),
          kD = this.options.overrideIndentation ? this.options.overrideIndentation(cD) : -1;
        return kD > -1 && (mD += kD - this.countColumn(aD, aD.search(/\S|$/))), mD
      }
      countColumn(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.length;
        return (0, kD.U)(DD, this.state.tabSize, ED)
      }
      lineIndent(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: aD,
            from: cD
          } = this.lineAt(DD, ED),
          mD = this.options.overrideIndentation;
        if (mD) {
          let DD = mD(cD);
          if (DD > -1) return DD
        }
        return this.countColumn(aD, aD.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const JD = new mD.h;

    function RD(DD, ED, aD) {
      for (let cD = DD; cD; cD = cD.next) {
        let DD = XD(cD.node);
        if (DD) return DD(LD.create(ED, aD, cD))
      }
      return 0
    }

    function XD(DD) {
      let ED = DD.type.prop(JD);
      if (ED) return ED;
      let aD, cD = DD.firstChild;
      if (cD && (aD = cD.type.prop(mD.h.closedBy))) {
        let ED = DD.lastChild,
          cD = ED && aD.indexOf(ED.name) > -1;
        return DD => zD(DD, !0, 1, void 0, cD && ! function(DD) {
          return DD.pos == DD.options.simulateBreak && DD.options.simulateDoubleBreak
        }(DD) ? ED.from : void 0)
      }
      return null == DD.parent ? oD : null
    }

    function oD() {
      return 0
    }
    class LD extends BD {
      constructor(DD, ED, aD) {
        super(DD.state, DD.options), this.base = DD, this.pos = ED, this.context = aD
      }
      get node() {
        return this.context.node
      }
      static create(DD, ED, aD) {
        return new LD(DD, ED, aD)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(DD) {
        let ED = this.state.doc.lineAt(DD.from);
        for (;;) {
          let aD = DD.resolve(ED.from);
          for (; aD.parent && aD.parent.from == aD.from;) aD = aD.parent;
          if (xD(aD, DD)) break;
          ED = this.state.doc.lineAt(aD.from)
        }
        return this.lineIndent(ED.from)
      }
      continue () {
        return RD(this.context.next, this.base, this.pos)
      }
    }

    function xD(DD, ED) {
      for (let aD = ED; aD; aD = aD.parent)
        if (DD == aD) return !0;
      return !1
    }

    function iD(DD) {
      let {
        closing: ED,
        align: aD = !0,
        units: cD = 1
      } = DD;
      return DD => zD(DD, aD, cD, ED)
    }

    function zD(DD, ED, aD, cD, mD) {
      let kD = DD.textAfter,
        TD = kD.match(/^\s*/)[0].length,
        vD = cD && kD.slice(TD, TD + cD.length) == cD || mD == DD.pos + TD,
        nD = ED ? function(DD) {
          let ED = DD.node,
            aD = ED.childAfter(ED.from),
            cD = ED.lastChild;
          if (!aD) return null;
          let mD = DD.options.simulateBreak,
            kD = DD.state.doc.lineAt(aD.from),
            TD = null == mD || mD <= kD.from ? kD.to : Math.min(kD.to, mD);
          for (let vD = aD.to;;) {
            let DD = ED.childAfter(vD);
            if (!DD || DD == cD) return null;
            if (!DD.type.isSkipped) {
              if (DD.from >= TD) return null;
              let ED = /^ */.exec(kD.text.slice(aD.to - kD.from))[0].length;
              return {
                from: aD.from,
                to: aD.to + ED
              }
            }
            vD = DD.to
          }
        }(DD) : null;
      return nD ? vD ? DD.column(nD.from) : DD.column(nD.to) : DD.baseIndent + (vD ? 0 : DD.unit * aD)
    }
    const fD = DD => DD.baseIndent;

    function lD() {
      let {
        except: DD,
        units: ED = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return aD => {
        let cD = DD && DD.test(aD.textAfter);
        return aD.baseIndent + (cD ? 0 : ED * aD.unit)
      }
    }
    const hD = 200;

    function YD() {
      return kD.o.transactionFilter.of((DD => {
        if (!DD.docChanged || !DD.isUserEvent("input.type") && !DD.isUserEvent("input.complete")) return DD;
        let ED = DD.startState.languageDataAt("indentOnInput", DD.startState.selection.main.head);
        if (!ED.length) return DD;
        let aD = DD.newDoc,
          {
            head: cD
          } = DD.newSelection.main,
          mD = aD.lineAt(cD);
        if (cD > mD.from + hD) return DD;
        let kD = aD.sliceString(mD.from, cD);
        if (!ED.some((DD => DD.test(kD)))) return DD;
        let {
          state: TD
        } = DD, vD = -1, nD = [];
        for (let {
            head: sD
          }
          of TD.selection.zy) {
          let DD = TD.doc.lineAt(sD);
          if (DD.from == vD) continue;
          vD = DD.from;
          let ED = qD(TD, DD.from);
          if (null == ED) continue;
          let aD = /^\s*/.exec(DD.text)[0],
            cD = rD(TD, ED);
          aD != cD && nD.push({
            from: DD.from,
            to: DD.from + aD.length,
            insert: cD
          })
        }
        return nD.length ? [DD, {
          changes: nD,
          sequential: !0
        }] : DD
      }))
    }
    const UD = kD.p.define(),
      pD = new mD.h;

    function gD(DD) {
      let ED = DD.firstChild,
        aD = DD.lastChild;
      return ED && ED.to < aD.from ? {
        from: ED.to,
        to: aD.type.isError ? DD.to : aD.from
      } : null
    }

    function ZD(DD) {
      let ED = DD.lastChild;
      return ED && ED.to == DD.to && ED.type.isError
    }

    function OD(DD, ED, aD) {
      for (let cD of DD.facet(UD)) {
        let mD = cD(DD, ED, aD);
        if (mD) return mD
      }
      return function(DD, ED, aD) {
        let cD = FD(DD);
        if (cD.length < aD) return null;
        let mD = null;
        for (let kD = cD.resolveStack(aD, 1); kD; kD = kD.next) {
          let TD = kD.node;
          if (TD.to <= aD || TD.from > aD) continue;
          if (mD && TD.from < ED) break;
          let vD = TD.type.prop(pD);
          if (vD && (TD.to < cD.length - 50 || cD.length == DD.doc.length || !ZD(TD))) {
            let cD = vD(TD, DD);
            cD && cD.from <= aD && cD.from >= ED && cD.to > aD && (mD = cD)
          }
        }
        return mD
      }(DD, ED, aD)
    }

    function dD(DD, ED) {
      let aD = ED.mapPos(DD.from, 1),
        cD = ED.mapPos(DD.to, -1);
      return aD >= cD ? void 0 : {
        from: aD,
        to: cD
      }
    }
    const DE = kD.E.define({
        map: dD
      }),
      EE = kD.E.define({
        map: dD
      });

    function aE(DD) {
      let ED = [];
      for (let {
          head: aD
        }
        of DD.state.selection.zy) ED.some((DD => DD.from <= aD && DD.to >= aD)) || ED.push(DD.lineBlockAt(aD));
      return ED
    }
    const cE = kD.F.define({
      create: () => TD.b.none,
      update(DD, ED) {
        ED.isUserEvent("delete") && ED.changes.iterChangedRanges(((ED, aD) => DD = mE(DD, ED, aD))), DD = DD.map(ED.changes);
        for (let aD of ED.effects)
          if (aD.is(DE) && !TE(DD, aD.value.from, aD.value.to)) {
            let {
              preparePlaceholder: cD
            } = ED.state.facet(uE), mD = cD ? TD.b.replace({
              widget: new FE(cD(ED.state, aD.value))
            }) : CE;
            DD = DD.update({
              add: [mD.range(aD.value.from, aD.value.to)]
            })
          } else aD.is(EE) && (DD = DD.update({
            filter: (DD, ED) => aD.value.from != DD || aD.value.to != ED,
            filterFrom: aD.value.from,
            filterTo: aD.value.to
          }));
        return ED.selection && (DD = mE(DD, ED.selection.main.head)), DD
      },
      provide: DD => TD.e.AE.from(DD),
      toJSON(DD, ED) {
        let aD = [];
        return DD.between(0, ED.doc.length, ((DD, ED) => {
          aD.push(DD, ED)
        })), aD
      },
      fromJSON(DD) {
        if (!Array.isArray(DD) || DD.length % 2) throw new RangeError("Invalid JSON for fold state");
        let ED = [];
        for (let aD = 0; aD < DD.length;) {
          let cD = DD[aD++],
            mD = DD[aD++];
          if ("number" != typeof cD || "number" != typeof mD) throw new RangeError("Invalid JSON for fold state");
          ED.push(CE.range(cD, mD))
        }
        return TD.b.set(ED, !0)
      }
    });

    function mE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ED,
        cD = !1;
      return DD.between(ED, aD, ((DD, mD) => {
        DD < aD && mD > ED && (cD = !0)
      })), cD ? DD.update({
        filterFrom: ED,
        filterTo: aD,
        filter: (DD, cD) => DD >= aD || cD <= ED
      }) : DD
    }

    function kE(DD, ED, aD) {
      var cD;
      let mD = null;
      return null === (cD = DD.field(cE, !1)) || void 0 === cD || cD.between(ED, aD, ((DD, ED) => {
        (!mD || mD.from > DD) && (mD = {
          from: DD,
          to: ED
        })
      })), mD
    }

    function TE(DD, ED, aD) {
      let cD = !1;
      return DD.between(ED, ED, ((DD, mD) => {
        DD == ED && mD == aD && (cD = !0)
      })), cD
    }

    function vE(DD, ED) {
      return DD.field(cE, !1) ? ED : ED.concat(kD.E.appendConfig.of(yE()))
    }

    function nE(DD, ED) {
      let aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        cD = DD.state.doc.lineAt(ED.from).number,
        mD = DD.state.doc.lineAt(ED.to).number;
      return TD.e.announce.of(`${DD.state.phrase(aD?"Folded lines":"Unfolded lines")} ${cD} ${DD.state.phrase("to")} ${mD}.`)
    }
    const sE = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: DD => {
          for (let ED of aE(DD)) {
            let aD = OD(DD.state, ED.from, ED.to);
            if (aD) return DD.dispatch({
              effects: vE(DD.state, [DE.of(aD), nE(DD, aD)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: DD => {
          if (!DD.state.field(cE, !1)) return !1;
          let ED = [];
          for (let aD of aE(DD)) {
            let cD = kE(DD.state, aD.from, aD.to);
            cD && ED.push(EE.of(cD), nE(DD, cD, !1))
          }
          return ED.length && DD.dispatch({
            effects: ED
          }), ED.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: DD => {
          let {
            state: ED
          } = DD, aD = [];
          for (let cD = 0; cD < ED.doc.length;) {
            let mD = DD.lineBlockAt(cD),
              kD = OD(ED, mD.from, mD.to);
            kD && aD.push(DE.of(kD)), cD = (kD ? DD.lineBlockAt(kD.to) : mD).to + 1
          }
          return aD.length && DD.dispatch({
            effects: vE(DD.state, aD)
          }), !!aD.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: DD => {
          let ED = DD.state.field(cE, !1);
          if (!ED || !ED.size) return !1;
          let aD = [];
          return ED.between(0, DD.state.doc.length, ((DD, ED) => {
            aD.push(EE.of({
              from: DD,
              to: ED
            }))
          })), DD.dispatch({
            effects: aD
          }), !0
        }
      }],
      IE = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      uE = kD.p.define({
        combine: DD => (0, kD.Q)(DD, IE)
      });

    function yE(DD) {
      let ED = [cE, bE];
      return DD && ED.push(uE.of(DD)), ED
    }

    function SE(DD, ED) {
      let {
        state: aD
      } = DD, cD = aD.facet(uE), mD = ED => {
        let aD = DD.lineBlockAt(DD.posAtDOM(ED.target)),
          cD = kE(DD.state, aD.from, aD.to);
        cD && DD.dispatch({
          effects: EE.of(cD)
        }), ED.preventDefault()
      };
      if (cD.placeholderDOM) return cD.placeholderDOM(DD, mD, ED);
      let kD = document.createElement("span");
      return kD.textContent = cD.placeholderText, kD.setAttribute("aria-label", aD.phrase("folded code")), kD.title = aD.phrase("unfold"), kD.className = "cm-foldPlaceholder", kD.onclick = mD, kD
    }
    const CE = TD.b.replace({
      widget: new class extends TD.n {
        toDOM(DD) {
          return SE(DD, null)
        }
      }
    });
    class FE extends TD.n {
      constructor(DD) {
        super(), this.value = DD
      }
      eq(DD) {
        return this.value == DD.value
      }
      toDOM(DD) {
        return SE(DD, this.value)
      }
    }
    const jE = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class VE extends TD.h {
      constructor(DD, ED) {
        super(), this.config = DD, this.open = ED
      }
      eq(DD) {
        return this.config == DD.config && this.open == DD.open
      }
      toDOM(DD) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let ED = document.createElement("span");
        return ED.textContent = this.open ? this.config.openText : this.config.closedText, ED.title = DD.state.phrase(this.open ? "Fold line" : "Unfold line"), ED
      }
    }

    function eE() {
      let DD = {
          ...jE,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        ED = new VE(DD, !0),
        aD = new VE(DD, !1),
        cD = TD.k.fromClass(class {
          constructor(DD) {
            this.from = DD.viewport.from, this.markers = this.buildMarkers(DD)
          }
          update(ED) {
            (ED.docChanged || ED.viewportChanged || ED.startState.facet(GD) != ED.state.facet(GD) || ED.startState.field(cE, !1) != ED.state.field(cE, !1) || FD(ED.startState) != FD(ED.state) || DD.foldingChanged(ED)) && (this.markers = this.buildMarkers(ED.view))
          }
          buildMarkers(DD) {
            let cD = new kD.x;
            for (let mD of DD.viewportLineBlocks) {
              let kD = kE(DD.state, mD.from, mD.to) ? aD : OD(DD.state, mD.from, mD.to) ? ED : null;
              kD && cD.add(mD.from, mD.from, kD)
            }
            return cD.finish()
          }
        }),
        {
          domEventHandlers: mD
        } = DD;
      return [cD, (0, TD.C)({
        class: "cm-foldGutter",
        markers(DD) {
          var ED;
          return (null === (ED = DD.plugin(cD)) || void 0 === ED ? void 0 : ED.markers) || kD.z.empty
        },
        initialSpacer: () => new VE(DD, !1),
        domEventHandlers: {
          ...mD,
          click: (DD, ED, aD) => {
            if (mD.click && mD.click(DD, ED, aD)) return !0;
            let cD = kE(DD.state, ED.from, ED.to);
            if (cD) return DD.dispatch({
              effects: EE.of(cD)
            }), !0;
            let kD = OD(DD.state, ED.from, ED.to);
            return !!kD && (DD.dispatch({
              effects: DE.of(kD)
            }), !0)
          }
        }
      }), yE()]
    }
    const bE = TD.e.baseTheme({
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
    class WE {
      constructor(DD, ED) {
        let aD;

        function cD(DD) {
          let ED = nD.e.newName();
          return (aD || (aD = Object.create(null)))["." + ED] = DD, ED
        }
        this.specs = DD;
        const mD = "string" == typeof ED.all ? ED.all : ED.all ? cD(ED.all) : void 0,
          kD = ED.scope;
        this.scope = kD instanceof yD ? DD => DD.prop(sD) == kD.data : kD ? DD => DD == kD : void 0, this.style = (0, vD.f)(DD.map((DD => ({
          tag: DD.tag,
          class: DD.class || cD(Object.assign({}, DD, {
            tag: null
          }))
        }))), {
          all: mD
        }).style, this.module = aD ? new nD.e(aD) : null, this.themeType = ED.themeType
      }
      static define(DD, ED) {
        return new WE(DD, ED || {})
      }
    }
    const wE = kD.p.define(),
      ME = kD.p.define({
        combine: DD => DD.length ? [DD[0]] : null
      });

    function AE(DD) {
      let ED = DD.facet(wE);
      return ED.length ? ED : DD.facet(ME)
    }

    function PE(DD, ED) {
      let aD, cD = [GE];
      return DD instanceof WE && (DD.module && cD.push(TD.e.styleModule.of(DD.module)), aD = DD.themeType), (null === ED || void 0 === ED ? void 0 : ED.fallback) ? cD.push(ME.of(DD)) : aD ? cD.push(wE.computeN([TD.e.darkTheme], (ED => ED.facet(TD.e.darkTheme) == ("dark" == aD) ? [DD] : []))) : cD.push(wE.of(DD)), cD
    }
    class NE {
      constructor(DD) {
        this.markCache = Object.create(null), this.tree = FD(DD.state), this.AE = this.buildDeco(DD, AE(DD.state)), this.decoratedTo = DD.viewport.to
      }
      update(DD) {
        let ED = FD(DD.state),
          aD = AE(DD.state),
          cD = aD != AE(DD.startState),
          {
            viewport: mD
          } = DD.view,
          kD = DD.changes.mapPos(this.decoratedTo, 1);
        ED.length < mD.to && !cD && ED.type == this.tree.type && kD >= mD.to ? (this.AE = this.AE.map(DD.changes), this.decoratedTo = kD) : (ED != this.tree || DD.viewportChanged || cD) && (this.tree = ED, this.AE = this.buildDeco(DD.view, aD), this.decoratedTo = mD.to)
      }
      buildDeco(DD, ED) {
        if (!ED || !this.tree.length) return TD.b.none;
        let aD = new kD.x;
        for (let {
            from: cD,
            to: mD
          }
          of DD.YED)(0, vD.c)(this.tree, ED, ((DD, ED, cD) => {
          aD.add(DD, ED, this.markCache[cD] || (this.markCache[cD] = TD.b.mark({
            class: cD
          })))
        }), cD, mD);
        return aD.finish()
      }
    }
    const GE = kD.u.high(TD.k.fromClass(NE, {
        AE: DD => DD.AE
      })),
      tE = WE.define([{
        tag: vD.j.meta,
        color: "#404740"
      }, {
        tag: vD.j.link,
        textDecoration: "underline"
      }, {
        tag: vD.j.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: vD.j.emphasis,
        fontStyle: "italic"
      }, {
        tag: vD.j.strong,
        fontWeight: "bold"
      }, {
        tag: vD.j.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: vD.j.keyword,
        color: "#708"
      }, {
        tag: [vD.j.atom, vD.j.bool, vD.j.url, vD.j.contentSeparator, vD.j.labelName],
        color: "#219"
      }, {
        tag: [vD.j.literal, vD.j.inserted],
        color: "#164"
      }, {
        tag: [vD.j.string, vD.j.deleted],
        color: "#a11"
      }, {
        tag: [vD.j.regexp, vD.j.escape, vD.j.special(vD.j.string)],
        color: "#e40"
      }, {
        tag: vD.j.definition(vD.j.variableName),
        color: "#00f"
      }, {
        tag: vD.j.local(vD.j.variableName),
        color: "#30a"
      }, {
        tag: [vD.j.typeName, vD.j.namespace],
        color: "#085"
      }, {
        tag: vD.j.className,
        color: "#167"
      }, {
        tag: [vD.j.special(vD.j.variableName), vD.j.macroName],
        color: "#256"
      }, {
        tag: vD.j.definition(vD.j.propertyName),
        color: "#00c"
      }, {
        tag: vD.j.comment,
        color: "#940"
      }, {
        tag: vD.j.invalid,
        color: "#f00"
      }]),
      KE = TD.e.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      HE = 1e4,
      QE = "()[]{}",
      rE = kD.p.define({
        combine: DD => (0, kD.Q)(DD, {
          afterCursor: !0,
          brackets: QE,
          maxScanDistance: HE,
          renderMatch: JE
        })
      }),
      qE = TD.b.mark({
        class: "cm-matchingBracket"
      }),
      BE = TD.b.mark({
        class: "cm-nonmatchingBracket"
      });

    function JE(DD) {
      let ED = [],
        aD = DD.matched ? qE : BE;
      return ED.push(aD.range(DD.start.from, DD.start.to)), DD.end && ED.push(aD.range(DD.end.from, DD.end.to)), ED
    }

    function RE(DD) {
      let ED = [],
        aD = DD.facet(rE);
      for (let cD of DD.selection.zy) {
        if (!cD.empty) continue;
        let mD = zE(DD, cD.head, -1, aD) || cD.head > 0 && zE(DD, cD.head - 1, 1, aD) || aD.afterCursor && (zE(DD, cD.head, 1, aD) || cD.head < DD.doc.length && zE(DD, cD.head + 1, -1, aD));
        mD && (ED = ED.concat(aD.renderMatch(mD, DD)))
      }
      return TD.b.set(ED, !0)
    }
    const XE = [TD.k.fromClass(class {
      constructor(DD) {
        this.paused = !1, this.AE = RE(DD.state)
      }
      update(DD) {
        (DD.docChanged || DD.selectionSet || this.paused) && (DD.view.composing ? (this.AE = this.AE.map(DD.changes), this.paused = !0) : (this.AE = RE(DD.state), this.paused = !1))
      }
    }, {
      AE: DD => DD.AE
    }), KE];

    function oE() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [rE.of(DD), XE]
    }
    const LE = new mD.h;

    function xE(DD, ED, aD) {
      let cD = DD.prop(ED < 0 ? mD.h.openedBy : mD.h.closedBy);
      if (cD) return cD;
      if (1 == DD.name.length) {
        let cD = aD.indexOf(DD.name);
        if (cD > -1 && cD % 2 == (ED < 0 ? 1 : 0)) return [aD[cD + ED]]
      }
      return null
    }

    function iE(DD) {
      let ED = DD.type.prop(LE);
      return ED ? ED(DD.node) : DD
    }

    function zE(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        mD = cD.maxScanDistance || HE,
        kD = cD.brackets || QE,
        TD = FD(DD),
        vD = TD.resolveInner(ED, aD);
      for (let nD = vD; nD; nD = nD.parent) {
        let cD = xE(nD.type, aD, kD);
        if (cD && nD.from < nD.to) {
          let mD = iE(nD);
          if (mD && (aD > 0 ? ED >= mD.from && ED < mD.to : ED > mD.from && ED <= mD.to)) return fE(DD, ED, aD, nD, mD, cD, kD)
        }
      }
      return function(DD, ED, aD, cD, mD, kD, TD) {
        if (aD < 0 ? !ED : ED == DD.doc.length) return null;
        let vD = aD < 0 ? DD.sliceDoc(ED - 1, ED) : DD.sliceDoc(ED, ED + 1),
          nD = TD.indexOf(vD);
        if (nD < 0 || nD % 2 == 0 != aD > 0) return null;
        let sD = {
            from: aD < 0 ? ED - 1 : ED,
            to: aD > 0 ? ED + 1 : ED
          },
          ID = DD.doc.iterRange(ED, aD > 0 ? DD.doc.length : 0),
          uD = 0;
        for (let yD = 0; !ID.next().done && yD <= kD;) {
          let DD = ID.value;
          aD < 0 && (yD += DD.length);
          let kD = ED + yD * aD;
          for (let ED = aD > 0 ? 0 : DD.length - 1, vD = aD > 0 ? DD.length : -1; ED != vD; ED += aD) {
            let vD = TD.indexOf(DD[ED]);
            if (!(vD < 0 || cD.resolveInner(kD + ED, 1).type != mD))
              if (vD % 2 == 0 == aD > 0) uD++;
              else {
                if (1 == uD) return {
                  start: sD,
                  end: {
                    from: kD + ED,
                    to: kD + ED + 1
                  },
                  matched: vD >> 1 == nD >> 1
                };
                uD--
              }
          }
          aD > 0 && (yD += DD.length)
        }
        return ID.done ? {
          start: sD,
          matched: !1
        } : null
      }(DD, ED, aD, TD, vD.type, mD, kD)
    }

    function fE(DD, ED, aD, cD, mD, kD, TD) {
      let vD = cD.parent,
        nD = {
          from: mD.from,
          to: mD.to
        },
        sD = 0,
        ID = null === vD || void 0 === vD ? void 0 : vD.cursor();
      if (ID && (aD < 0 ? ID.childBefore(cD.from) : ID.childAfter(cD.to)))
        do {
          if (aD < 0 ? ID.to <= cD.from : ID.from >= cD.to) {
            if (0 == sD && kD.indexOf(ID.type.name) > -1 && ID.from < ID.to) {
              let DD = iE(ID);
              return {
                start: nD,
                end: DD ? {
                  from: DD.from,
                  to: DD.to
                } : void 0,
                matched: !0
              }
            }
            if (xE(ID.type, aD, TD)) sD++;
            else if (xE(ID.type, -aD, TD)) {
              if (0 == sD) {
                let DD = iE(ID);
                return {
                  start: nD,
                  end: DD && DD.from < DD.to ? {
                    from: DD.from,
                    to: DD.to
                  } : void 0,
                  matched: !1
                }
              }
              sD--
            }
          }
        } while (aD < 0 ? ID.prevSibling() : ID.nextSibling());
      return {
        start: nD,
        matched: !1
      }
    }
    const lE = Object.create(null),
      hE = [mD.m.none],
      YE = [],
      UE = Object.create(null),
      pE = Object.create(null);
    for (let [OE, dE] of [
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
      ]) pE[OE] = ZE(lE, dE);

    function gE(DD, ED) {
      YE.indexOf(DD) > -1 || (YE.push(DD), console.warn(ED))
    }

    function ZE(DD, ED) {
      let aD = [];
      for (let mD of ED.split(" ")) {
        let ED = [];
        for (let aD of mD.split(".")) {
          let cD = DD[aD] || vD.j[aD];
          cD ? "function" == typeof cD ? ED.length ? ED = ED.map(cD) : gE(aD, `Modifier ${aD} used at start of tag`) : ED.length ? gE(aD, `Tag ${aD} used as modifier`) : ED = Array.isArray(cD) ? cD : [cD] : gE(aD, `Unknown highlighting tag ${aD}`)
        }
        for (let DD of ED) aD.push(DD)
      }
      if (!aD.length) return 0;
      let cD = ED.replace(/ /g, "_"),
        kD = cD + " " + aD.map((DD => DD.id)),
        TD = UE[kD];
      if (TD) return TD.id;
      let nD = UE[kD] = mD.m.define({
        id: hE.length,
        name: cD,
        props: [(0, vD.e)({
          [cD]: aD
        })]
      });
      return hE.push(nD), nD.id
    }
    TD.d.RTL, TD.d.LTR
  },
  55575: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => bD,
      d: () => AD
    });
    var cD = aD(55524),
      mD = aD(55517),
      kD = aD(55537);
    class TD {
      constructor(DD, ED, aD) {
        this.from = DD, this.to = ED, this.diagnostic = aD
      }
    }
    class vD {
      constructor(DD, ED, aD) {
        this.diagnostics = DD, this.panel = ED, this.selected = aD
      }
      static init(DD, ED, aD) {
        let kD = aD.facet(wD).markerFilter;
        kD && (DD = kD(DD, aD));
        let TD = DD.slice().sort(((DD, ED) => DD.from - ED.from || DD.to - ED.to)),
          sD = new mD.x,
          ID = [],
          uD = 0,
          yD = aD.doc.iter(),
          SD = 0,
          CD = aD.doc.length;
        for (let mD = 0;;) {
          let DD, ED, aD = mD == TD.length ? null : TD[mD];
          if (!aD && !ID.length) break;
          if (ID.length) DD = uD, ED = ID.reduce(((DD, ED) => Math.min(DD, ED.to)), aD && aD.from > DD ? aD.from : 1e8);
          else {
            if (DD = aD.from, DD > CD) break;
            ED = aD.to, ID.push(aD), mD++
          }
          for (; mD < TD.length;) {
            let aD = TD[mD];
            if (aD.from != DD || !(aD.to > aD.from || aD.to == DD)) {
              ED = Math.min(aD.from, ED);
              break
            }
            ID.push(aD), mD++, ED = Math.min(aD.to, ED)
          }
          ED = Math.min(ED, CD);
          let kD = !1;
          if (ID.some((aD => aD.from == DD && (aD.to == ED || ED == CD))) && (kD = DD == ED, !kD && ED - DD < 10)) {
            let aD = DD - (SD + yD.value.length);
            aD > 0 && (yD.next(aD), SD = DD);
            for (let cD = DD;;) {
              if (cD >= ED) {
                kD = !0;
                break
              }
              if (!yD.lineBreak && SD + yD.value.length > cD) break;
              cD = SD + yD.value.length, SD += yD.value.length, yD.next()
            }
          }
          let vD = BD(ID);
          if (kD) sD.add(DD, DD, cD.b.widget({
            widget: new GD(vD),
            diagnostics: ID.slice()
          }));
          else {
            let aD = ID.reduce(((DD, ED) => ED.markClass ? DD + " " + ED.markClass : DD), "");
            sD.add(DD, ED, cD.b.mark({
              class: "cm-lintRange cm-lintRange-" + vD + aD,
              diagnostics: ID.slice(),
              inclusiveEnd: ID.some((DD => DD.to > ED))
            }))
          }
          if (uD = ED, uD == CD) break;
          for (let cD = 0; cD < ID.length; cD++) ID[cD].to <= uD && ID.splice(cD--, 1)
        }
        let FD = sD.finish();
        return new vD(FD, ED, nD(FD))
      }
    }

    function nD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        cD = null;
      return DD.between(aD, 1e9, ((DD, aD, mD) => {
        let {
          spec: kD
        } = mD;
        if (!(ED && kD.diagnostics.indexOf(ED) < 0))
          if (cD) {
            if (kD.diagnostics.indexOf(cD.diagnostic) < 0) return !1;
            cD = new TD(cD.from, aD, cD.diagnostic)
          } else cD = new TD(DD, aD, ED || kD.diagnostics[0])
      })), cD
    }

    function sD(DD, ED) {
      let aD = ED.pos,
        cD = ED.end || aD,
        mD = DD.state.facet(wD).hideOn(DD, aD, cD);
      if (null != mD) return mD;
      let kD = DD.startState.doc.lineAt(ED.pos);
      return !(!DD.effects.some((DD => DD.is(uD))) && !DD.changes.touchesRange(kD.from, Math.max(kD.to, cD)))
    }

    function ID(DD, ED) {
      return DD.field(CD, !1) ? ED : ED.concat(mD.E.appendConfig.of(JD))
    }
    const uD = mD.E.define(),
      yD = mD.E.define(),
      SD = mD.E.define(),
      CD = mD.F.define({
        create: () => new vD(cD.b.none, null, null),
        update(DD, ED) {
          if (ED.docChanged && DD.diagnostics.size) {
            let aD = DD.diagnostics.map(ED.changes),
              cD = null,
              mD = DD.panel;
            if (DD.selected) {
              let mD = ED.changes.mapPos(DD.selected.from, 1);
              cD = nD(aD, DD.selected.diagnostic, mD) || nD(aD, null, mD)
            }!aD.size && mD && ED.state.facet(wD).autoPanel && (mD = null), DD = new vD(aD, mD, cD)
          }
          for (let aD of ED.effects)
            if (aD.is(uD)) {
              let cD = ED.state.facet(wD).autoPanel ? aD.value.length ? KD.open : null : DD.panel;
              DD = vD.init(aD.value, cD, ED.state)
            } else aD.is(yD) ? DD = new vD(DD.diagnostics, aD.value ? KD.open : null, DD.selected) : aD.is(SD) && (DD = new vD(DD.diagnostics, DD.panel, aD.value));
          return DD
        },
        provide: DD => [cD.bb.from(DD, (DD => DD.panel)), cD.e.AE.from(DD, (DD => DD.diagnostics))]
      });
    const FD = cD.b.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function jD(DD, ED, aD) {
      let cD, {
          diagnostics: mD
        } = DD.state.field(CD),
        kD = -1,
        TD = -1;
      mD.between(ED - (aD < 0 ? 1 : 0), ED + (aD > 0 ? 1 : 0), ((DD, mD, vD) => {
        let {
          spec: nD
        } = vD;
        if (ED >= DD && ED <= mD && (DD == mD || (ED > DD || aD > 0) && (ED < mD || aD < 0))) return cD = nD.diagnostics, kD = DD, TD = mD, !1
      }));
      let vD = DD.state.facet(wD).tooltipFilter;
      return cD && vD && (cD = vD(cD, DD.state)), cD ? {
        pos: kD,
        end: TD,
        above: DD.state.doc.lineAt(kD).to < TD,
        create: () => ({
          dom: VD(DD, cD)
        })
      } : null
    }

    function VD(DD, ED) {
      return (0, kD.e)("ul", {
        class: "cm-tooltip-lint"
      }, ED.map((ED => ND(DD, ED, !1))))
    }
    const eD = DD => {
        let ED = DD.state.field(CD, !1);
        return !(!ED || !ED.panel) && (DD.dispatch({
          effects: yD.of(!1)
        }), !0)
      },
      bD = [{
        key: "Mod-Shift-m",
        run: DD => {
          let ED = DD.state.field(CD, !1);
          ED && ED.panel || DD.dispatch({
            effects: ID(DD.state, [yD.of(!0)])
          });
          let aD = (0, cD.w)(DD, KD.open);
          return aD && aD.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: DD => {
          let ED = DD.state.field(CD, !1);
          if (!ED) return !1;
          let aD = DD.state.selection.main,
            cD = nD(ED.diagnostics, null, aD.to + 1);
          return !(!cD && (cD = nD(ED.diagnostics, null, 0), !cD || cD.from == aD.from && cD.to == aD.to)) && (DD.dispatch({
            selection: {
              anchor: cD.from,
              head: cD.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      WD = cD.k.fromClass(class {
        constructor(DD) {
          this.view = DD, this.timeout = -1, this.set = !0;
          let {
            delay: ED
          } = DD.state.facet(wD);
          this.lintTime = Date.now() + ED, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, ED)
        }
        run() {
          clearTimeout(this.timeout);
          let DD = Date.now();
          if (DD < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - DD);
          else {
            this.set = !1;
            let {
              state: DD
            } = this.view, {
              sources: ED
            } = DD.facet(wD);
            ED.length && function(DD, ED, aD) {
              let cD = [],
                mD = -1;
              for (let kD of DD) kD.then((aD => {
                cD.push(aD), clearTimeout(mD), cD.length == DD.length ? ED(cD) : mD = setTimeout((() => ED(cD)), 200)
              }), aD)
            }(ED.map((DD => Promise.resolve(DD(this.view)))), (ED => {
              this.view.state.doc == DD.doc && this.view.dispatch(function(DD, ED) {
                return {
                  effects: ID(DD, [uD.of(ED)])
                }
              }(this.view.state, ED.reduce(((DD, ED) => DD.concat(ED)))))
            }), (DD => {
              (0, cD.S)(this.view.state, DD)
            }))
          }
        }
        update(DD) {
          let ED = DD.state.facet(wD);
          (DD.docChanged || ED != DD.startState.facet(wD) || ED.needsRefresh && ED.needsRefresh(DD)) && (this.lintTime = Date.now() + ED.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, ED.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const wD = mD.p.define({
      combine: DD => ({
        sources: DD.map((DD => DD.source)).filter((DD => null != DD)),
        ...(0, mD.Q)(DD.map((DD => DD.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: MD,
          tooltipFilter: MD,
          needsRefresh: (DD, ED) => DD ? ED ? aD => DD(aD) || ED(aD) : DD : ED,
          hideOn: (DD, ED) => DD ? ED ? (aD, cD, mD) => DD(aD, cD, mD) || ED(aD, cD, mD) : DD : ED,
          autoPanel: (DD, ED) => DD || ED
        })
      })
    });

    function MD(DD, ED) {
      return DD ? ED ? (aD, cD) => ED(DD(aD, cD), cD) : DD : ED
    }

    function AD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [wD.of({
        source: DD,
        config: ED
      }), WD, JD]
    }

    function PD(DD) {
      let ED = [];
      if (DD) DD: for (let {
          name: aD
        }
        of DD) {
        for (let DD = 0; DD < aD.length; DD++) {
          let cD = aD[DD];
          if (/[a-zA-Z]/.test(cD) && !ED.some((DD => DD.toLowerCase() == cD.toLowerCase()))) {
            ED.push(cD);
            continue DD
          }
        }
        ED.push("")
      }
      return ED
    }

    function ND(DD, ED, aD) {
      var cD;
      let mD = aD ? PD(ED.actions) : [];
      return (0, kD.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + ED.severity
      }, (0, kD.e)("span", {
        class: "cm-diagnosticText"
      }, ED.renderMessage ? ED.renderMessage(DD) : ED.message), null === (cD = ED.actions) || void 0 === cD ? void 0 : cD.map(((aD, cD) => {
        let TD = !1,
          vD = cD => {
            if (cD.preventDefault(), TD) return;
            TD = !0;
            let mD = nD(DD.state.field(CD).diagnostics, ED);
            mD && aD.apply(DD, mD.from, mD.to)
          },
          {
            name: sD
          } = aD,
          ID = mD[cD] ? sD.indexOf(mD[cD]) : -1,
          uD = ID < 0 ? sD : [sD.slice(0, ID), (0, kD.e)("u", sD.slice(ID, ID + 1)), sD.slice(ID + 1)],
          yD = aD.markClass ? " " + aD.markClass : "";
        return (0, kD.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + yD,
          onclick: vD,
          onmousedown: vD,
          "aria-label": ` Action: ${sD}${ID<0?"":` (access key "${mD[cD]})"`}.`
        }, uD)
      })), ED.source && (0, kD.e)("div", {
        class: "cm-diagnosticSource"
      }, ED.source))
    }
    class GD extends cD.n {
      constructor(DD) {
        super(), this.sev = DD
      }
      eq(DD) {
        return DD.sev == this.sev
      }
      toDOM() {
        return (0, kD.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class tD {
      constructor(DD, ED) {
        this.diagnostic = ED, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = ND(DD, ED, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class KD {
      constructor(DD) {
        this.view = DD, this.items = [];
        this.list = (0, kD.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: ED => {
            if (!(ED.ctrlKey || ED.altKey || ED.metaKey)) {
              if (27 == ED.keyCode) eD(this.view), this.view.focus();
              else if (38 == ED.keyCode || 33 == ED.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == ED.keyCode || 34 == ED.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == ED.keyCode) this.moveSelection(0);
              else if (35 == ED.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == ED.keyCode) this.view.focus();
              else {
                if (!(ED.keyCode >= 65 && ED.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: aD
                  } = this.items[this.selectedIndex], cD = PD(aD.actions);
                  for (let mD = 0; mD < cD.length; mD++)
                    if (cD[mD].toUpperCase().charCodeAt(0) == ED.keyCode) {
                      let ED = nD(this.view.state.field(CD).diagnostics, aD);
                      ED && aD.actions[mD].apply(DD, ED.from, ED.to)
                    }
                }
              }
              ED.preventDefault()
            }
          },
          onclick: DD => {
            for (let ED = 0; ED < this.items.length; ED++) this.items[ED].dom.contains(DD.target) && this.moveSelection(ED)
          }
        }), this.dom = (0, kD.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, kD.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => eD(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let DD = this.view.state.field(CD).selected;
        if (!DD) return -1;
        for (let ED = 0; ED < this.items.length; ED++)
          if (this.items[ED].diagnostic == DD.diagnostic) return ED;
        return -1
      }
      update() {
        let {
          diagnostics: DD,
          selected: ED
        } = this.view.state.field(CD), aD = 0, cD = !1, mD = null, kD = new Set;
        for (DD.between(0, this.view.state.doc.length, ((DD, TD, vD) => {
            let {
              spec: nD
            } = vD;
            for (let sD of nD.diagnostics) {
              if (kD.has(sD)) continue;
              kD.add(sD);
              let DD, TD = -1;
              for (let ED = aD; ED < this.items.length; ED++)
                if (this.items[ED].diagnostic == sD) {
                  TD = ED;
                  break
                } TD < 0 ? (DD = new tD(this.view, sD), this.items.splice(aD, 0, DD), cD = !0) : (DD = this.items[TD], TD > aD && (this.items.splice(aD, TD - aD), cD = !0)), ED && DD.diagnostic == ED.diagnostic ? DD.dom.hasAttribute("aria-selected") || (DD.dom.setAttribute("aria-selected", "true"), mD = DD) : DD.dom.hasAttribute("aria-selected") && DD.dom.removeAttribute("aria-selected"), aD++
            }
          })); aD < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) cD = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new tD(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), cD = !0), mD ? (this.list.setAttribute("aria-activedescendant", mD.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: mD.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: DD => {
            let {
              sel: ED,
              panel: aD
            } = DD, cD = aD.height / this.list.offsetHeight;
            ED.top < aD.top ? this.list.scrollTop -= (aD.top - ED.top) / cD : ED.bottom > aD.bottom && (this.list.scrollTop += (ED.bottom - aD.bottom) / cD)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), cD && this.sync()
      }
      sync() {
        let DD = this.list.firstChild;

        function ED() {
          let ED = DD;
          DD = ED.nextSibling, ED.remove()
        }
        for (let aD of this.items)
          if (aD.dom.parentNode == this.list) {
            for (; DD != aD.dom;) ED();
            DD = aD.dom.nextSibling
          } else this.list.insertBefore(aD.dom, DD);
        for (; DD;) ED()
      }
      moveSelection(DD) {
        if (this.selectedIndex < 0) return;
        let ED = nD(this.view.state.field(CD).diagnostics, this.items[DD].diagnostic);
        ED && this.view.dispatch({
          selection: {
            anchor: ED.from,
            head: ED.to
          },
          scrollIntoView: !0,
          effects: SD.of(ED)
        })
      }
      static open(DD) {
        return new KD(DD)
      }
    }

    function HD(DD) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(DD)}</svg>')`
    }

    function QD(DD) {
      return HD(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${DD}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const rD = cD.e.baseTheme({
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
        backgroundImage: QD("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: QD("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: QD("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: QD("#66d")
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

    function qD(DD) {
      return "error" == DD ? 4 : "warning" == DD ? 3 : "info" == DD ? 2 : 1
    }

    function BD(DD) {
      let ED = "hint",
        aD = 1;
      for (let cD of DD) {
        let DD = qD(cD.severity);
        DD > aD && (aD = DD, ED = cD.severity)
      }
      return ED
    }
    cD.h;
    const JD = [CD, cD.e.AE.compute([CD], (DD => {
      let {
        selected: ED,
        panel: aD
      } = DD.field(CD);
      return ED && aD && ED.from != ED.to ? cD.b.set([FD.range(ED.from, ED.to)]) : cD.b.none
    })), (0, cD.L)(jD, {
      hideOn: sD
    }), rD]
  },
  55571: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => OD,
      g: () => VD,
      j: () => dD
    });
    var cD = aD(55524),
      mD = aD(55517),
      kD = aD(55537);
    const TD = "function" == typeof String.prototype.normalize ? DD => DD.normalize("NFKD") : DD => DD;
    class vD {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.length,
          mD = arguments.length > 4 ? arguments[4] : void 0,
          kD = arguments.length > 5 ? arguments[5] : void 0;
        this.test = kD, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = DD.iterRange(aD, cD), this.bufferStart = aD, this.normalize = mD ? DD => mD(TD(DD)) : TD, this.query = this.normalize(ED)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, mD.L)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let DD = this.peek();
          if (DD < 0) return this.done = !0, this;
          let ED = (0, mD.bb)(DD),
            aD = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, mD.O)(DD);
          let cD = this.normalize(ED);
          if (cD.length)
            for (let mD = 0, kD = aD;; mD++) {
              let DD = cD.charCodeAt(mD),
                TD = this.match(DD, kD, this.bufferPos + this.bufferStart);
              if (mD == cD.length - 1) {
                if (TD) return this.value = TD, this;
                break
              }
              kD == aD && mD < ED.length && ED.charCodeAt(mD) == DD && kD++
            }
        }
      }
      match(DD, ED, aD) {
        let cD = null;
        for (let mD = 0; mD < this.matches.length; mD += 2) {
          let ED = this.matches[mD],
            kD = !1;
          this.query.charCodeAt(ED) == DD && (ED == this.query.length - 1 ? cD = {
            from: this.matches[mD + 1],
            to: aD
          } : (this.matches[mD]++, kD = !0)), kD || (this.matches.splice(mD, 2), mD -= 2)
        }
        return this.query.charCodeAt(0) == DD && (1 == this.query.length ? cD = {
          from: ED,
          to: aD
        } : this.matches.push(1, ED)), cD && this.test && !this.test(cD.from, cD.to, this.buffer, this.bufferStart) && (cD = null), cD
      }
    }
    "undefined" != typeof Symbol && (vD.prototype[Symbol.iterator] = function() {
      return this
    });
    const nD = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      sD = "gm" + (null == /x/.unicode ? "" : "u");
    class ID {
      constructor(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : DD.length;
        if (this.text = DD, this.to = mD, this.curLine = "", this.done = !1, this.value = nD, /\\[sWDnr]|\n|\r|\[\^/.test(ED)) return new SD(DD, ED, aD, cD, mD);
        this.re = new RegExp(ED, sD + ((null === aD || void 0 === aD ? void 0 : aD.ignoreCase) ? "i" : "")), this.test = null === aD || void 0 === aD ? void 0 : aD.test, this.iter = DD.iter();
        let kD = DD.lineAt(cD);
        this.curLineStart = kD.from, this.matchPos = CD(DD, cD), this.getLine(this.curLineStart)
      }
      getLine(DD) {
        this.iter.next(DD), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let DD = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = DD;
          let ED = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (ED) {
            let aD = this.curLineStart + ED.index,
              cD = aD + ED[0].length;
            if (this.matchPos = CD(this.text, cD + (aD == cD ? 1 : 0)), aD == this.curLineStart + this.curLine.length && this.nextLine(), (aD < cD || aD > this.value.to) && (!this.test || this.test(aD, cD, ED))) return this.value = {
              from: aD,
              to: cD,
              match: ED
            }, this;
            DD = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), DD = 0
          }
        }
      }
    }
    const uD = new WeakMap;
    class yD {
      constructor(DD, ED) {
        this.from = DD, this.text = ED
      }
      get to() {
        return this.from + this.text.length
      }
      static get(DD, ED, aD) {
        let cD = uD.get(DD);
        if (!cD || cD.from >= aD || cD.to <= ED) {
          let cD = new yD(ED, DD.sliceString(ED, aD));
          return uD.set(DD, cD), cD
        }
        if (cD.from == ED && cD.to == aD) return cD;
        let {
          text: mD,
          from: kD
        } = cD;
        return kD > ED && (mD = DD.sliceString(ED, kD) + mD, kD = ED), cD.to < aD && (mD += DD.sliceString(cD.to, aD)), uD.set(DD, new yD(kD, mD)), new yD(ED, mD.slice(ED - kD, aD - kD))
      }
    }
    class SD {
      constructor(DD, ED, aD, cD, mD) {
        this.text = DD, this.to = mD, this.done = !1, this.value = nD, this.matchPos = CD(DD, cD), this.re = new RegExp(ED, sD + ((null === aD || void 0 === aD ? void 0 : aD.ignoreCase) ? "i" : "")), this.test = null === aD || void 0 === aD ? void 0 : aD.test, this.flat = yD.get(DD, cD, this.chunkEnd(cD + 5e3))
      }
      chunkEnd(DD) {
        return DD >= this.to ? this.to : this.text.lineAt(DD).to
      }
      next() {
        for (;;) {
          let DD = this.re.lastIndex = this.matchPos - this.flat.from,
            ED = this.re.exec(this.flat.text);
          if (ED && !ED[0] && ED.index == DD && (this.re.lastIndex = DD + 1, ED = this.re.exec(this.flat.text)), ED) {
            let DD = this.flat.from + ED.index,
              aD = DD + ED[0].length;
            if ((this.flat.to >= this.to || ED.index + ED[0].length <= this.flat.text.length - 10) && (!this.test || this.test(DD, aD, ED))) return this.value = {
              from: DD,
              to: aD,
              match: ED
            }, this.matchPos = CD(this.text, aD + (DD == aD ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = yD.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function CD(DD, ED) {
      if (ED >= DD.length) return ED;
      let aD, cD = DD.lineAt(ED);
      for (; ED < cD.to && (aD = cD.text.charCodeAt(ED - cD.from)) >= 56320 && aD < 57344;) ED++;
      return ED
    }
    "undefined" != typeof Symbol && (ID.prototype[Symbol.iterator] = SD.prototype[Symbol.iterator] = function() {
      return this
    });
    const FD = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      jD = mD.p.define({
        combine: DD => (0, mD.Q)(DD, FD, {
          highlightWordAroundCursor: (DD, ED) => DD || ED,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function VD(DD) {
      let ED = [MD, wD];
      return DD && ED.push(jD.of(DD)), ED
    }
    const eD = cD.b.mark({
        class: "cm-selectionMatch"
      }),
      bD = cD.b.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function WD(DD, ED, aD, cD) {
      return (0 == aD || DD(ED.sliceDoc(aD - 1, aD)) != mD.j.Word) && (cD == ED.doc.length || DD(ED.sliceDoc(cD, cD + 1)) != mD.j.Word)
    }
    const wD = cD.k.fromClass(class {
        constructor(DD) {
          this.AE = this.getDeco(DD)
        }
        update(DD) {
          (DD.selectionSet || DD.docChanged || DD.viewportChanged) && (this.AE = this.getDeco(DD.view))
        }
        getDeco(DD) {
          let ED = DD.state.facet(jD),
            {
              state: aD
            } = DD,
            kD = aD.selection;
          if (kD.zy.length > 1) return cD.b.none;
          let TD, nD = kD.main,
            sD = null;
          if (nD.empty) {
            if (!ED.highlightWordAroundCursor) return cD.b.none;
            let DD = aD.wordAt(nD.head);
            if (!DD) return cD.b.none;
            sD = aD.charCategorizer(nD.head), TD = aD.sliceDoc(DD.from, DD.to)
          } else {
            let DD = nD.to - nD.from;
            if (DD < ED.minSelectionLength || DD > 200) return cD.b.none;
            if (ED.wholeWords) {
              if (TD = aD.sliceDoc(nD.from, nD.to), sD = aD.charCategorizer(nD.head), !WD(sD, aD, nD.from, nD.to) || ! function(DD, ED, aD, cD) {
                  return DD(ED.sliceDoc(aD, aD + 1)) == mD.j.Word && DD(ED.sliceDoc(cD - 1, cD)) == mD.j.Word
                }(sD, aD, nD.from, nD.to)) return cD.b.none
            } else if (TD = aD.sliceDoc(nD.from, nD.to), !TD) return cD.b.none
          }
          let ID = [];
          for (let mD of DD.YED) {
            let DD = new vD(aD.doc, TD, mD.from, mD.to);
            for (; !DD.next().done;) {
              let {
                from: mD,
                to: kD
              } = DD.value;
              if ((!sD || WD(sD, aD, mD, kD)) && (nD.empty && mD <= nD.from && kD >= nD.to ? ID.push(bD.range(mD, kD)) : (mD >= nD.to || kD <= nD.from) && ID.push(eD.range(mD, kD)), ID.length > ED.maxMatches)) return cD.b.none
            }
          }
          return cD.b.set(ID)
        }
      }, {
        AE: DD => DD.AE
      }),
      MD = cD.e.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const AD = mD.p.define({
      combine: DD => (0, mD.Q)(DD, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: DD => new DE(DD),
        scrollToMatch: DD => cD.e.scrollIntoView(DD)
      })
    });
    class PD {
      constructor(DD) {
        this.search = DD.search, this.caseSensitive = !!DD.caseSensitive, this.literal = !!DD.literal, this.regexp = !!DD.regexp, this.replace = DD.replace || "", this.valid = !!this.search && (!this.regexp || function(DD) {
          try {
            return new RegExp(DD, sD), !0
          } catch (ED) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!DD.wholeWord, this.test = DD.test
      }
      unquote(DD) {
        return this.literal ? DD : DD.replace(/\\([nrt\\])/g, ((DD, ED) => "n" == ED ? "\n" : "r" == ED ? "\r" : "t" == ED ? "\t" : "\\"))
      }
      eq(DD) {
        return this.search == DD.search && this.replace == DD.replace && this.caseSensitive == DD.caseSensitive && this.regexp == DD.regexp && this.wholeWord == DD.wholeWord && this.test == DD.test
      }
      create() {
        return this.regexp ? new rD(this) : new tD(this)
      }
      getCursor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aD = arguments.length > 2 ? arguments[2] : void 0,
          cD = DD.doc ? DD : mD.o.create({
            doc: DD
          });
        return null == aD && (aD = cD.doc.length), this.regexp ? KD(this, cD, ED, aD) : GD(this, cD, ED, aD)
      }
    }
    class ND {
      constructor(DD) {
        this.spec = DD
      }
    }

    function GD(DD, ED, aD, cD) {
      let kD;
      var TD, nD;
      return DD.wholeWord && (TD = ED.doc, nD = ED.charCategorizer(ED.selection.main.head), kD = (DD, ED, aD, cD) => ((cD > DD || cD + aD.length < ED) && (cD = Math.max(0, DD - 2), aD = TD.sliceString(cD, Math.min(TD.length, ED + 2))), (nD(HD(aD, DD - cD)) != mD.j.Word || nD(QD(aD, DD - cD)) != mD.j.Word) && (nD(QD(aD, ED - cD)) != mD.j.Word || nD(HD(aD, ED - cD)) != mD.j.Word))), DD.test && (kD = function(DD, ED, aD) {
        return (cD, mD, kD, TD) => {
          if (aD && !aD(cD, mD, kD, TD)) return !1;
          let vD = cD >= TD && mD <= TD + kD.length ? kD.slice(cD - TD, mD - TD) : ED.doc.sliceString(cD, mD);
          return DD(vD, ED, cD, mD)
        }
      }(DD.test, ED, kD)), new vD(ED.doc, DD.unquoted, aD, cD, DD.caseSensitive ? void 0 : DD => DD.toLowerCase(), kD)
    }
    class tD extends ND {
      constructor(DD) {
        super(DD)
      }
      nextMatch(DD, ED, aD) {
        let cD = GD(this.spec, DD, aD, DD.doc.length).nextOverlapping();
        if (cD.done) {
          let aD = Math.min(DD.doc.length, ED + this.spec.unquoted.length);
          cD = GD(this.spec, DD, 0, aD).nextOverlapping()
        }
        return cD.done || cD.value.from == ED && cD.value.to == aD ? null : cD.value
      }
      prevMatchInRange(DD, ED, aD) {
        for (let cD = aD;;) {
          let aD = Math.max(ED, cD - 1e4 - this.spec.unquoted.length),
            mD = GD(this.spec, DD, aD, cD),
            kD = null;
          for (; !mD.nextOverlapping().done;) kD = mD.value;
          if (kD) return kD;
          if (aD == ED) return null;
          cD -= 1e4
        }
      }
      prevMatch(DD, ED, aD) {
        let cD = this.prevMatchInRange(DD, 0, ED);
        return cD || (cD = this.prevMatchInRange(DD, Math.max(0, aD - this.spec.unquoted.length), DD.doc.length)), !cD || cD.from == ED && cD.to == aD ? null : cD
      }
      getReplacement(DD) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(DD, ED) {
        let aD = GD(this.spec, DD, 0, DD.doc.length),
          cD = [];
        for (; !aD.next().done;) {
          if (cD.length >= ED) return null;
          cD.push(aD.value)
        }
        return cD
      }
      highlight(DD, ED, aD, cD) {
        let mD = GD(this.spec, DD, Math.max(0, ED - this.spec.unquoted.length), Math.min(aD + this.spec.unquoted.length, DD.doc.length));
        for (; !mD.next().done;) cD(mD.value.from, mD.value.to)
      }
    }

    function KD(DD, ED, aD, cD) {
      let kD;
      var TD;
      return DD.wholeWord && (TD = ED.charCategorizer(ED.selection.main.head), kD = (DD, ED, aD) => !aD[0].length || (TD(HD(aD.input, aD.index)) != mD.j.Word || TD(QD(aD.input, aD.index)) != mD.j.Word) && (TD(QD(aD.input, aD.index + aD[0].length)) != mD.j.Word || TD(HD(aD.input, aD.index + aD[0].length)) != mD.j.Word)), DD.test && (kD = function(DD, ED, aD) {
        return (cD, mD, kD) => (!aD || aD(cD, mD, kD)) && DD(kD[0], ED, cD, mD)
      }(DD.test, ED, kD)), new ID(ED.doc, DD.search, {
        ignoreCase: !DD.caseSensitive,
        test: kD
      }, aD, cD)
    }

    function HD(DD, ED) {
      return DD.slice((0, mD.Y)(DD, ED, !1), ED)
    }

    function QD(DD, ED) {
      return DD.slice(ED, (0, mD.Y)(DD, ED))
    }
    class rD extends ND {
      nextMatch(DD, ED, aD) {
        let cD = KD(this.spec, DD, aD, DD.doc.length).next();
        return cD.done && (cD = KD(this.spec, DD, 0, ED).next()), cD.done ? null : cD.value
      }
      prevMatchInRange(DD, ED, aD) {
        for (let cD = 1;; cD++) {
          let mD = Math.max(ED, aD - 1e4 * cD),
            kD = KD(this.spec, DD, mD, aD),
            TD = null;
          for (; !kD.next().done;) TD = kD.value;
          if (TD && (mD == ED || TD.from > mD + 10)) return TD;
          if (mD == ED) return null
        }
      }
      prevMatch(DD, ED, aD) {
        return this.prevMatchInRange(DD, 0, ED) || this.prevMatchInRange(DD, aD, DD.doc.length)
      }
      getReplacement(DD) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((ED, aD) => {
          if ("&" == aD) return DD.match[0];
          if ("$" == aD) return "$";
          for (let cD = aD.length; cD > 0; cD--) {
            let ED = +aD.slice(0, cD);
            if (ED > 0 && ED < DD.match.length) return DD.match[ED] + aD.slice(cD)
          }
          return ED
        }))
      }
      matchAll(DD, ED) {
        let aD = KD(this.spec, DD, 0, DD.doc.length),
          cD = [];
        for (; !aD.next().done;) {
          if (cD.length >= ED) return null;
          cD.push(aD.value)
        }
        return cD
      }
      highlight(DD, ED, aD, cD) {
        let mD = KD(this.spec, DD, Math.max(0, ED - 250), Math.min(aD + 250, DD.doc.length));
        for (; !mD.next().done;) cD(mD.value.from, mD.value.to)
      }
    }
    const qD = mD.E.define(),
      BD = mD.E.define(),
      JD = mD.F.define({
        create: DD => new RD(UD(DD).create(), null),
        update(DD, ED) {
          for (let aD of ED.effects) aD.is(qD) ? DD = new RD(aD.value.create(), DD.panel) : aD.is(BD) && (DD = new RD(DD.query, aD.value ? YD : null));
          return DD
        },
        provide: DD => cD.bb.from(DD, (DD => DD.panel))
      });
    class RD {
      constructor(DD, ED) {
        this.query = DD, this.panel = ED
      }
    }
    const XD = cD.b.mark({
        class: "cm-searchMatch"
      }),
      oD = cD.b.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      LD = cD.k.fromClass(class {
        constructor(DD) {
          this.view = DD, this.AE = this.highlight(DD.state.field(JD))
        }
        update(DD) {
          let ED = DD.state.field(JD);
          (ED != DD.startState.field(JD) || DD.docChanged || DD.selectionSet || DD.viewportChanged) && (this.AE = this.highlight(ED))
        }
        highlight(DD) {
          let {
            query: ED,
            panel: aD
          } = DD;
          if (!aD || !ED.spec.valid) return cD.b.none;
          let {
            view: kD
          } = this, TD = new mD.x;
          for (let cD = 0, mD = kD.YED, vD = mD.length; cD < vD; cD++) {
            let {
              from: DD,
              to: aD
            } = mD[cD];
            for (; cD < vD - 1 && aD > mD[cD + 1].from - 500;) aD = mD[++cD].to;
            ED.highlight(kD.state, DD, aD, ((DD, ED) => {
              let aD = kD.state.selection.zy.some((aD => aD.from == DD && aD.to == ED));
              TD.add(DD, ED, aD ? oD : XD)
            }))
          }
          return TD.finish()
        }
      }, {
        AE: DD => DD.AE
      });

    function xD(DD) {
      return ED => {
        let aD = ED.state.field(JD, !1);
        return aD && aD.query.spec.valid ? DD(ED, aD) : ZD(ED)
      }
    }
    const iD = xD(((DD, ED) => {
        let {
          query: aD
        } = ED, {
          to: cD
        } = DD.state.selection.main, kD = aD.nextMatch(DD.state, cD, cD);
        if (!kD) return !1;
        let TD = mD.n.single(kD.from, kD.to),
          vD = DD.state.facet(AD);
        return DD.dispatch({
          selection: TD,
          effects: [mE(DD, kD), vD.scrollToMatch(TD.main, DD)],
          userEvent: "select.search"
        }), gD(DD), !0
      })),
      zD = xD(((DD, ED) => {
        let {
          query: aD
        } = ED, {
          state: cD
        } = DD, {
          from: kD
        } = cD.selection.main, TD = aD.prevMatch(cD, kD, kD);
        if (!TD) return !1;
        let vD = mD.n.single(TD.from, TD.to),
          nD = DD.state.facet(AD);
        return DD.dispatch({
          selection: vD,
          effects: [mE(DD, TD), nD.scrollToMatch(vD.main, DD)],
          userEvent: "select.search"
        }), gD(DD), !0
      })),
      fD = xD(((DD, ED) => {
        let {
          query: aD
        } = ED, cD = aD.matchAll(DD.state, 1e3);
        return !(!cD || !cD.length) && (DD.dispatch({
          selection: mD.n.create(cD.map((DD => mD.n.range(DD.from, DD.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      lD = xD(((DD, ED) => {
        let {
          query: aD
        } = ED, {
          state: kD
        } = DD, {
          from: TD,
          to: vD
        } = kD.selection.main;
        if (kD.readOnly) return !1;
        let nD = aD.nextMatch(kD, TD, TD);
        if (!nD) return !1;
        let sD, ID, uD = nD,
          yD = [],
          SD = [];
        uD.from == TD && uD.to == vD && (ID = kD.toText(aD.getReplacement(uD)), yD.push({
          from: uD.from,
          to: uD.to,
          insert: ID
        }), uD = aD.nextMatch(kD, uD.from, uD.to), SD.push(cD.e.announce.of(kD.phrase("replaced match on line $", kD.doc.lineAt(TD).number) + ".")));
        let CD = DD.state.changes(yD);
        return uD && (sD = mD.n.single(uD.from, uD.to).map(CD), SD.push(mE(DD, uD)), SD.push(kD.facet(AD).scrollToMatch(sD.main, DD))), DD.dispatch({
          changes: CD,
          selection: sD,
          effects: SD,
          userEvent: "input.replace"
        }), !0
      })),
      hD = xD(((DD, ED) => {
        let {
          query: aD
        } = ED;
        if (DD.state.readOnly) return !1;
        let mD = aD.matchAll(DD.state, 1e9).map((DD => {
          let {
            from: ED,
            to: cD
          } = DD;
          return {
            from: ED,
            to: cD,
            insert: aD.getReplacement(DD)
          }
        }));
        if (!mD.length) return !1;
        let kD = DD.state.phrase("replaced $ matches", mD.length) + ".";
        return DD.dispatch({
          changes: mD,
          effects: cD.e.announce.of(kD),
          userEvent: "input.replace.all"
        }), !0
      }));

    function YD(DD) {
      return DD.state.facet(AD).createPanel(DD)
    }

    function UD(DD, ED) {
      var aD, cD, mD, kD, TD;
      let vD = DD.selection.main,
        nD = vD.empty || vD.to > vD.from + 100 ? "" : DD.sliceDoc(vD.from, vD.to);
      if (ED && !nD) return ED;
      let sD = DD.facet(AD);
      return new PD({
        search: (null !== (aD = null === ED || void 0 === ED ? void 0 : ED.literal) && void 0 !== aD ? aD : sD.literal) ? nD : nD.replace(/\n/g, "\\n"),
        caseSensitive: null !== (cD = null === ED || void 0 === ED ? void 0 : ED.caseSensitive) && void 0 !== cD ? cD : sD.caseSensitive,
        literal: null !== (mD = null === ED || void 0 === ED ? void 0 : ED.literal) && void 0 !== mD ? mD : sD.literal,
        regexp: null !== (kD = null === ED || void 0 === ED ? void 0 : ED.regexp) && void 0 !== kD ? kD : sD.regexp,
        wholeWord: null !== (TD = null === ED || void 0 === ED ? void 0 : ED.wholeWord) && void 0 !== TD ? TD : sD.wholeWord
      })
    }

    function pD(DD) {
      let ED = (0, cD.w)(DD, YD);
      return ED && ED.dom.querySelector("[main-field]")
    }

    function gD(DD) {
      let ED = pD(DD);
      ED && ED == DD.root.activeElement && ED.select()
    }
    const ZD = DD => {
        let ED = DD.state.field(JD, !1);
        if (ED && ED.panel) {
          let aD = pD(DD);
          if (aD && aD != DD.root.activeElement) {
            let cD = UD(DD.state, ED.query.spec);
            cD.valid && DD.dispatch({
              effects: qD.of(cD)
            }), aD.focus(), aD.select()
          }
        } else DD.dispatch({
          effects: [BD.of(!0), ED ? qD.of(UD(DD.state, ED.query.spec)) : mD.E.appendConfig.of(TE)]
        });
        return !0
      },
      OD = DD => {
        let ED = DD.state.field(JD, !1);
        if (!ED || !ED.panel) return !1;
        let aD = (0, cD.w)(DD, YD);
        return aD && aD.dom.contains(DD.root.activeElement) && DD.focus(), DD.dispatch({
          effects: BD.of(!1)
        }), !0
      },
      dD = [{
        key: "Mod-f",
        run: ZD,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: iD,
        shift: zD,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: iD,
        shift: zD,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: OD,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD, cD = ED.selection;
          if (cD.zy.length > 1 || cD.main.empty) return !1;
          let {
            from: kD,
            to: TD
          } = cD.main, nD = [], sD = 0;
          for (let ID = new vD(ED.doc, ED.sliceDoc(kD, TD)); !ID.next().done;) {
            if (nD.length > 1e3) return !1;
            ID.value.from == kD && (sD = nD.length), nD.push(mD.n.range(ID.value.from, ID.value.to))
          }
          return aD(ED.update({
            selection: mD.n.create(nD, sD),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: DD => {
          let {
            state: ED
          } = DD, aD = String(ED.doc.lineAt(DD.state.selection.main.head).number), {
            close: kD,
            result: TD
          } = (0, cD._)(DD, {
            label: ED.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: aD
            },
            focus: !0,
            submitLabel: ED.phrase("go")
          });
          return TD.then((aD => {
            let TD = aD && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(aD.elements.line.value);
            if (!TD) return void DD.dispatch({
              effects: kD
            });
            let vD = ED.doc.lineAt(ED.selection.main.head),
              [, nD, sD, ID, uD] = TD,
              yD = ID ? +ID.slice(1) : 0,
              SD = sD ? +sD : vD.number;
            if (sD && uD) {
              let DD = SD / 100;
              nD && (DD = DD * ("-" == nD ? -1 : 1) + vD.number / ED.doc.lines), SD = Math.round(ED.doc.lines * DD)
            } else sD && nD && (SD = SD * ("-" == nD ? -1 : 1) + vD.number);
            let CD = ED.doc.line(Math.max(1, Math.min(ED.doc.lines, SD))),
              FD = mD.n.cursor(CD.from + Math.max(0, Math.min(yD, CD.length)));
            DD.dispatch({
              effects: [kD, cD.e.scrollIntoView(FD.from, {
                y: "center"
              })],
              selection: FD
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD, {
            zy: kD
          } = ED.selection;
          if (kD.some((DD => DD.from === DD.to))) return (DD => {
            let {
              state: ED,
              dispatch: aD
            } = DD, {
              selection: cD
            } = ED, kD = mD.n.create(cD.zy.map((DD => ED.wordAt(DD.head) || mD.n.cursor(DD.head))), cD.mainIndex);
            return !kD.eq(cD) && (aD(ED.update({
              selection: kD
            })), !0)
          })({
            state: ED,
            dispatch: aD
          });
          let TD = ED.sliceDoc(kD[0].from, kD[0].to);
          if (ED.selection.zy.some((DD => ED.sliceDoc(DD.from, DD.to) != TD))) return !1;
          let nD = function(DD, ED) {
            let {
              main: aD,
              zy: cD
            } = DD.selection, mD = DD.wordAt(aD.head), kD = mD && mD.from == aD.from && mD.to == aD.to;
            for (let TD = !1, nD = new vD(DD.doc, ED, cD[cD.length - 1].to);;) {
              if (nD.next(), !nD.done) {
                if (TD && cD.some((DD => DD.from == nD.value.from))) continue;
                if (kD) {
                  let ED = DD.wordAt(nD.value.from);
                  if (!ED || ED.from != nD.value.from || ED.to != nD.value.to) continue
                }
                return nD.value
              }
              if (TD) return null;
              nD = new vD(DD.doc, ED, 0, Math.max(0, cD[cD.length - 1].from - 1)), TD = !0
            }
          }(ED, TD);
          return !!nD && (aD(ED.update({
            selection: ED.selection.addRange(mD.n.range(nD.from, nD.to), !1),
            effects: cD.e.scrollIntoView(nD.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class DE {
      constructor(DD) {
        this.view = DD;
        let ED = this.query = DD.state.field(JD).query.spec;

        function aD(DD, ED, aD) {
          return (0, kD.e)("button", {
            class: "cm-button",
            name: DD,
            onclick: ED,
            type: "button"
          }, aD)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, kD.e)("input", {
          value: ED.search,
          placeholder: EE(DD, "Find"),
          "aria-label": EE(DD, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, kD.e)("input", {
          value: ED.replace,
          placeholder: EE(DD, "Replace"),
          "aria-label": EE(DD, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, kD.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: ED.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, kD.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: ED.regexp,
          onchange: this.commit
        }), this.wordField = (0, kD.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: ED.wholeWord,
          onchange: this.commit
        }), this.dom = (0, kD.e)("div", {
          onkeydown: DD => this.keydown(DD),
          class: "cm-search"
        }, [this.searchField, aD("next", (() => iD(DD)), [EE(DD, "next")]), aD("prev", (() => zD(DD)), [EE(DD, "previous")]), aD("select", (() => fD(DD)), [EE(DD, "all")]), (0, kD.e)("label", null, [this.caseField, EE(DD, "match case")]), (0, kD.e)("label", null, [this.reField, EE(DD, "regexp")]), (0, kD.e)("label", null, [this.wordField, EE(DD, "by word")]), ...DD.state.readOnly ? [] : [(0, kD.e)("br"), this.replaceField, aD("replace", (() => lD(DD)), [EE(DD, "replace")]), aD("replaceAll", (() => hD(DD)), [EE(DD, "replace all")])], (0, kD.e)("button", {
          name: "close",
          onclick: () => OD(DD),
          "aria-label": EE(DD, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let DD = new PD({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        DD.eq(this.query) || (this.query = DD, this.view.dispatch({
          effects: qD.of(DD)
        }))
      }
      keydown(DD) {
        (0, cD.X)(this.view, DD, "search-panel") ? DD.preventDefault(): 13 == DD.keyCode && DD.target == this.searchField ? (DD.preventDefault(), (DD.shiftKey ? zD : iD)(this.view)) : 13 == DD.keyCode && DD.target == this.replaceField && (DD.preventDefault(), lD(this.view))
      }
      update(DD) {
        for (let ED of DD.transactions)
          for (let DD of ED.effects) DD.is(qD) && !DD.value.eq(this.query) && this.setQuery(DD.value)
      }
      setQuery(DD) {
        this.query = DD, this.searchField.value = DD.search, this.replaceField.value = DD.replace, this.caseField.checked = DD.caseSensitive, this.reField.checked = DD.regexp, this.wordField.checked = DD.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(AD).top
      }
    }

    function EE(DD, ED) {
      return DD.state.phrase(ED)
    }
    const aE = 30,
      cE = /[\s\.,:;?!]/;

    function mE(DD, ED) {
      let {
        from: aD,
        to: mD
      } = ED, kD = DD.state.doc.lineAt(aD), TD = DD.state.doc.lineAt(mD).to, vD = Math.max(kD.from, aD - aE), nD = Math.min(TD, mD + aE), sD = DD.state.sliceDoc(vD, nD);
      if (vD != kD.from)
        for (let cD = 0; cD < aE; cD++)
          if (!cE.test(sD[cD + 1]) && cE.test(sD[cD])) {
            sD = sD.slice(cD);
            break
          } if (nD != TD)
        for (let cD = sD.length - 1; cD > sD.length - aE; cD--)
          if (!cE.test(sD[cD - 1]) && cE.test(sD[cD])) {
            sD = sD.slice(0, cD);
            break
          } return cD.e.announce.of(`${DD.state.phrase("current match")}. ${sD} ${DD.state.phrase("on line")} ${kD.number}.`)
    }
    const kE = cD.e.baseTheme({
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
      TE = [JD, mD.u.low(LD), kE]
  },
  55524: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => rD,
      d: () => sE,
      e: () => Gm,
      h: () => vT,
      k: () => gE,
      n: () => HD,
      o: () => Hk,
      r: () => Zm,
      v: () => Tk,
      w: () => Ok,
      y: () => pk,
      C: () => yT,
      I: () => ek,
      F: () => rT,
      K: () => Ck,
      L: () => Uk,
      M: () => Jm,
      Q: () => tT,
      S: () => hE,
      T: () => Mk,
      U: () => Gk,
      X: () => om,
      _: () => cT,
      bb: () => aT,
      cb: () => ik
    });
    for (var cD = aD(55517), mD = aD(55528), kD = {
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
      }, TD = {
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
      }, vD = "undefined" != typeof navigator && /Mac/.test(navigator.platform), nD = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), sD = 0; sD < 10; sD++) kD[48 + sD] = kD[96 + sD] = String(sD);
    for (sD = 1; sD <= 24; sD++) kD[sD + 111] = "F" + sD;
    for (sD = 65; sD <= 90; sD++) kD[sD] = String.fromCharCode(sD + 32), TD[sD] = String.fromCharCode(sD);
    for (var ID in kD) TD.hasOwnProperty(ID) || (TD[ID] = kD[ID]);
    var uD = aD(55537);
    let yD = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      SD = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const CD = /Edge\/(\d+)/.exec(yD.userAgent),
      FD = /MSIE \d/.test(yD.userAgent),
      jD = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(yD.userAgent),
      VD = !!(FD || jD || CD),
      eD = !VD && /gecko\/(\d+)/i.test(yD.userAgent),
      bD = !VD && /Chrome\/(\d+)/.exec(yD.userAgent),
      WD = "webkitFontSmoothing" in SD.documentElement.style,
      wD = !VD && /Apple Computer/.test(yD.vendor),
      MD = wD && (/Mobile\/\w+/.test(yD.userAgent) || yD.maxTouchPoints > 2);
    var AD = {
      mac: MD || /Mac/.test(yD.platform),
      windows: /Win/.test(yD.platform),
      linux: /Linux|X11/.test(yD.platform),
      ie: VD,
      ie_version: FD ? SD.documentMode || 6 : jD ? +jD[1] : CD ? +CD[1] : 0,
      gecko: eD,
      gecko_version: eD ? +(/Firefox\/(\d+)/.exec(yD.userAgent) || [0, 0])[1] : 0,
      chrome: !!bD,
      chrome_version: bD ? +bD[1] : 0,
      ios: MD,
      android: /Android\b/.test(yD.userAgent),
      webkit: WD,
      webkit_version: WD ? +(/\bAppleWebKit\/(\d+)/.exec(yD.userAgent) || [0, 0])[1] : 0,
      safari: wD,
      safari_version: wD ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(yD.userAgent) || [0, 0])[1] : 0,
      tabSize: null != SD.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function PD(DD, ED) {
      for (let aD in DD) "class" == aD && ED.class ? ED.class += " " + DD.class : "style" == aD && ED.style ? ED.style += ";" + DD.style : ED[aD] = DD[aD];
      return ED
    }
    const ND = Object.create(null);

    function GD(DD, ED, aD) {
      if (DD == ED) return !0;
      DD || (DD = ND), ED || (ED = ND);
      let cD = Object.keys(DD),
        mD = Object.keys(ED);
      if (cD.length - (aD && cD.indexOf(aD) > -1 ? 1 : 0) != mD.length - (aD && mD.indexOf(aD) > -1 ? 1 : 0)) return !1;
      for (let kD of cD)
        if (kD != aD && (-1 == mD.indexOf(kD) || DD[kD] !== ED[kD])) return !1;
      return !0
    }

    function tD(DD, ED, aD) {
      let cD = !1;
      if (ED)
        for (let mD in ED) aD && mD in aD || (cD = !0, "style" == mD ? DD.style.cssText = "" : DD.removeAttribute(mD));
      if (aD)
        for (let mD in aD) ED && ED[mD] == aD[mD] || (cD = !0, "style" == mD ? DD.style.cssText = aD[mD] : DD.setAttribute(mD, aD[mD]));
      return cD
    }

    function KD(DD) {
      let ED = Object.create(null);
      for (let aD = 0; aD < DD.attributes.length; aD++) {
        let cD = DD.attributes[aD];
        ED[cD.name] = cD.value
      }
      return ED
    }
    class HD {
      eq(DD) {
        return !1
      }
      updateDOM(DD, ED, aD) {
        return !1
      }
      compare(DD) {
        return this == DD || this.constructor == DD.constructor && this.eq(DD)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(DD) {
        return !0
      }
      coordsAt(DD, ED, aD) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(DD) {}
    }
    var QD = function(DD) {
      return DD[DD.Text = 0] = "Text", DD[DD.WidgetBefore = 1] = "WidgetBefore", DD[DD.WidgetAfter = 2] = "WidgetAfter", DD[DD.WidgetRange = 3] = "WidgetRange", DD
    }(QD || (QD = {}));
    class rD extends cD.A {
      constructor(DD, ED, aD, cD) {
        super(), this.startSide = DD, this.endSide = ED, this.widget = aD, this.spec = cD
      }
      get heightRelevant() {
        return !1
      }
      static mark(DD) {
        return new qD(DD)
      }
      static widget(DD) {
        let ED = Math.max(-1e4, Math.min(1e4, DD.side || 0)),
          aD = !!DD.block;
        return ED += aD && !DD.inlineOrder ? ED > 0 ? 3e8 : -4e8 : ED > 0 ? 1e8 : -1e8, new JD(DD, ED, ED, aD, DD.widget || null, !1)
      }
      static replace(DD) {
        let ED, aD, cD = !!DD.block;
        if (DD.isBlockGap) ED = -5e8, aD = 4e8;
        else {
          let {
            start: mD,
            end: kD
          } = RD(DD, cD);
          ED = (mD ? cD ? -3e8 : -1 : 5e8) - 1, aD = 1 + (kD ? cD ? 2e8 : 1 : -6e8)
        }
        return new JD(DD, ED, aD, cD, DD.widget || null, !0)
      }
      static line(DD) {
        return new BD(DD)
      }
      static set(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return cD.z.of(DD, ED)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    rD.none = cD.z.empty;
    class qD extends rD {
      constructor(DD) {
        let {
          start: ED,
          end: aD
        } = RD(DD);
        super(ED ? -1 : 5e8, aD ? 1 : -6e8, null, DD), this.tagName = DD.tagName || "span", this.attrs = DD.class && DD.attributes ? PD(DD.attributes, {
          class: DD.class
        }) : DD.class ? {
          class: DD.class
        } : DD.attributes || ND
      }
      eq(DD) {
        return this == DD || DD instanceof qD && this.tagName == DD.tagName && GD(this.attrs, DD.attrs)
      }
      range(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        if (DD >= ED) throw new RangeError("Mark decorations may not be empty");
        return super.range(DD, ED)
      }
    }
    qD.prototype.point = !1;
    class BD extends rD {
      constructor(DD) {
        super(-2e8, -2e8, null, DD)
      }
      eq(DD) {
        return DD instanceof BD && this.spec.class == DD.spec.class && GD(this.spec.attributes, DD.spec.attributes)
      }
      range(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        if (ED != DD) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(DD, ED)
      }
    }
    BD.prototype.mapMode = cD.t.TrackBefore, BD.prototype.point = !0;
    class JD extends rD {
      constructor(DD, ED, aD, mD, kD, TD) {
        super(ED, aD, kD, DD), this.block = mD, this.isReplace = TD, this.mapMode = mD ? ED <= 0 ? cD.t.TrackBefore : cD.t.TrackAfter : cD.t.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? QD.WidgetRange : this.startSide <= 0 ? QD.WidgetBefore : QD.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(DD) {
        return DD instanceof JD && (ED = this.widget, aD = DD.widget, ED == aD || !!(ED && aD && ED.compare(aD))) && this.block == DD.block && this.startSide == DD.startSide && this.endSide == DD.endSide;
        var ED, aD
      }
      range(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        if (this.isReplace && (DD > ED || DD == ED && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && ED != DD) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(DD, ED)
      }
    }

    function RD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: aD,
          inclusiveEnd: cD
        } = DD;
      return null == aD && (aD = DD.inclusive), null == cD && (cD = DD.inclusive), {
        start: null !== aD && void 0 !== aD ? aD : ED,
        end: null !== cD && void 0 !== cD ? cD : ED
      }
    }

    function XD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        mD = aD.length - 1;
      mD >= 0 && aD[mD] + cD >= DD ? aD[mD] = Math.max(aD[mD], ED) : aD.push(DD, ED)
    }
    JD.prototype.point = !0;
    class oD extends cD.A {
      constructor(DD, ED) {
        super(), this.tagName = DD, this.attributes = ED
      }
      eq(DD) {
        return DD == this || DD instanceof oD && this.tagName == DD.tagName && GD(this.attributes, DD.attributes)
      }
      static create(DD) {
        return new oD(DD.tagName, DD.attributes || ND)
      }
      static set(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return cD.z.of(DD, ED)
      }
    }

    function LD(DD) {
      let ED;
      return ED = 11 == DD.nodeType ? DD.getSelection ? DD : DD.ownerDocument : DD, ED.getSelection()
    }

    function xD(DD, ED) {
      return !!ED && (DD == ED || DD.contains(1 != ED.nodeType ? ED.parentNode : ED))
    }

    function iD(DD, ED) {
      if (!ED.anchorNode) return !1;
      try {
        return xD(DD, ED.anchorNode)
      } catch (aD) {
        return !1
      }
    }

    function zD(DD) {
      return 3 == DD.nodeType ? cE(DD, 0, DD.nodeValue.length).getClientRects() : 1 == DD.nodeType ? DD.getClientRects() : []
    }

    function fD(DD, ED, aD, cD) {
      return !!aD && (YD(DD, ED, aD, cD, -1) || YD(DD, ED, aD, cD, 1))
    }

    function lD(DD) {
      for (var ED = 0;; ED++)
        if (!(DD = DD.previousSibling)) return ED
    }

    function hD(DD) {
      return 1 == DD.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(DD.nodeName)
    }

    function YD(DD, ED, aD, cD, mD) {
      for (;;) {
        if (DD == aD && ED == cD) return !0;
        if (ED == (mD < 0 ? 0 : UD(DD))) {
          if ("DIV" == DD.nodeName) return !1;
          let aD = DD.parentNode;
          if (!aD || 1 != aD.nodeType) return !1;
          ED = lD(DD) + (mD < 0 ? 0 : 1), DD = aD
        } else {
          if (1 != DD.nodeType) return !1;
          if (1 == (DD = DD.childNodes[ED + (mD < 0 ? -1 : 0)]).nodeType && "false" == DD.contentEditable) return !1;
          ED = mD < 0 ? UD(DD) : 0
        }
      }
    }

    function UD(DD) {
      return 3 == DD.nodeType ? DD.nodeValue.length : DD.childNodes.length
    }

    function pD(DD, ED) {
      let aD = ED ? DD.left : DD.right;
      return {
        left: aD,
        right: aD,
        top: DD.top,
        bottom: DD.bottom
      }
    }

    function gD(DD) {
      let ED = DD.visualViewport;
      return ED ? {
        left: 0,
        right: ED.width,
        top: 0,
        bottom: ED.height
      } : {
        left: 0,
        right: DD.innerWidth,
        top: 0,
        bottom: DD.innerHeight
      }
    }

    function ZD(DD, ED) {
      let aD = ED.width / DD.offsetWidth,
        cD = ED.height / DD.offsetHeight;
      return (aD > .995 && aD < 1.005 || !isFinite(aD) || Math.abs(ED.width - DD.offsetWidth) < 1) && (aD = 1), (cD > .995 && cD < 1.005 || !isFinite(cD) || Math.abs(ED.height - DD.offsetHeight) < 1) && (cD = 1), {
        scaleX: aD,
        scaleY: cD
      }
    }

    function OD(DD) {
      let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        aD = DD.ownerDocument,
        cD = null,
        mD = null;
      for (let kD = DD.parentNode; kD && (kD != aD.body && (ED && !cD || !mD));)
        if (1 == kD.nodeType) !mD && kD.scrollHeight > kD.clientHeight && (mD = kD), ED && !cD && kD.scrollWidth > kD.clientWidth && (cD = kD), kD = kD.assignedSlot || kD.parentNode;
        else {
          if (11 != kD.nodeType) break;
          kD = kD.host
        } return {
        x: cD,
        y: mD
      }
    }
    oD.prototype.startSide = oD.prototype.endSide = -1;
    class dD {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(DD) {
        return this.anchorNode == DD.anchorNode && this.anchorOffset == DD.anchorOffset && this.focusNode == DD.focusNode && this.focusOffset == DD.focusOffset
      }
      setRange(DD) {
        let {
          anchorNode: ED,
          focusNode: aD
        } = DD;
        this.set(ED, Math.min(DD.anchorOffset, ED ? UD(ED) : 0), aD, Math.min(DD.focusOffset, aD ? UD(aD) : 0))
      }
      set(DD, ED, aD, cD) {
        this.anchorNode = DD, this.anchorOffset = ED, this.focusNode = aD, this.focusOffset = cD
      }
    }
    let DE, EE = null;

    function aE(DD) {
      if (DD.setActive) return DD.setActive();
      if (EE) return DD.focus(EE);
      let ED = [];
      for (let aD = DD; aD && (ED.push(aD, aD.scrollTop, aD.scrollLeft), aD != aD.ownerDocument); aD = aD.parentNode);
      if (DD.focus(null == EE ? {
          get preventScroll() {
            return EE = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !EE) {
        EE = !1;
        for (let DD = 0; DD < ED.length;) {
          let aD = ED[DD++],
            cD = ED[DD++],
            mD = ED[DD++];
          aD.scrollTop != cD && (aD.scrollTop = cD), aD.scrollLeft != mD && (aD.scrollLeft = mD)
        }
      }
    }

    function cE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ED,
        cD = DE || (DE = document.createRange());
      return cD.setEnd(DD, aD), cD.setStart(DD, ED), cD
    }

    function mE(DD, ED, aD, cD) {
      let mD = {
        key: ED,
        code: ED,
        keyCode: aD,
        which: aD,
        cancelable: !0
      };
      cD && ({
        altKey: mD.altKey,
        ctrlKey: mD.ctrlKey,
        shiftKey: mD.shiftKey,
        metaKey: mD.metaKey
      } = cD);
      let kD = new KeyboardEvent("keydown", mD);
      kD.synthetic = !0, DD.dispatchEvent(kD);
      let TD = new KeyboardEvent("keyup", mD);
      return TD.synthetic = !0, DD.dispatchEvent(TD), kD.defaultPrevented || TD.defaultPrevented
    }

    function kE(DD) {
      return DD instanceof Window ? DD.pageYOffset > Math.max(0, DD.document.documentElement.scrollHeight - DD.innerHeight - 4) : DD.scrollTop > Math.max(1, DD.scrollHeight - DD.clientHeight - 4)
    }

    function TE(DD, ED) {
      for (let aD = DD, cD = ED;;) {
        if (3 == aD.nodeType && cD > 0) return {
          node: aD,
          offset: cD
        };
        if (1 == aD.nodeType && cD > 0) {
          if ("false" == aD.contentEditable) return null;
          aD = aD.childNodes[cD - 1], cD = UD(aD)
        } else {
          if (!aD.parentNode || hD(aD)) return null;
          cD = lD(aD), aD = aD.parentNode
        }
      }
    }

    function vE(DD, ED) {
      for (let aD = DD, cD = ED;;) {
        if (3 == aD.nodeType && cD < aD.nodeValue.length) return {
          node: aD,
          offset: cD
        };
        if (1 == aD.nodeType && cD < aD.childNodes.length) {
          if ("false" == aD.contentEditable) return null;
          aD = aD.childNodes[cD], cD = 0
        } else {
          if (!aD.parentNode || hD(aD)) return null;
          cD = lD(aD) + 1, aD = aD.parentNode
        }
      }
    }
    AD.safari && AD.safari_version >= 26 && (EE = !1);
    class nE {
      constructor(DD, ED) {
        let aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = DD, this.offset = ED, this.precise = aD
      }
      static before(DD, ED) {
        return new nE(DD.parentNode, lD(DD), ED)
      }
      static after(DD, ED) {
        return new nE(DD.parentNode, lD(DD) + 1, ED)
      }
    }
    var sE = function(DD) {
      return DD[DD.LTR = 0] = "LTR", DD[DD.RTL = 1] = "RTL", DD
    }(sE || (sE = {}));
    const IE = sE.LTR,
      uE = sE.RTL;

    function yE(DD) {
      let ED = [];
      for (let aD = 0; aD < DD.length; aD++) ED.push(1 << +DD[aD]);
      return ED
    }
    const SE = yE("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      CE = yE("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      FE = Object.create(null),
      jE = [];
    for (let qT of ["()", "[]", "{}"]) {
      let DD = qT.charCodeAt(0),
        ED = qT.charCodeAt(1);
      FE[DD] = ED, FE[ED] = -DD
    }

    function VE(DD) {
      return DD <= 247 ? SE[DD] : 1424 <= DD && DD <= 1524 ? 2 : 1536 <= DD && DD <= 1785 ? CE[DD - 1536] : 1774 <= DD && DD <= 2220 ? 4 : 8192 <= DD && DD <= 8204 ? 256 : 64336 <= DD && DD <= 65023 ? 4 : 1
    }
    const eE = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class bE {
      get dir() {
        return this.level % 2 ? uE : IE
      }
      constructor(DD, ED, aD) {
        this.from = DD, this.to = ED, this.level = aD
      }
      side(DD, ED) {
        return this.dir == ED == DD ? this.to : this.from
      }
      forward(DD, ED) {
        return DD == (this.dir == ED)
      }
      static find(DD, ED, aD, cD) {
        let mD = -1;
        for (let kD = 0; kD < DD.length; kD++) {
          let TD = DD[kD];
          if (TD.from <= ED && TD.to >= ED) {
            if (TD.level == aD) return kD;
            (mD < 0 || (0 != cD ? cD < 0 ? TD.from < ED : TD.to > ED : DD[mD].level > TD.level)) && (mD = kD)
          }
        }
        if (mD < 0) throw new RangeError("Index out of range");
        return mD
      }
    }

    function WE(DD, ED) {
      if (DD.length != ED.length) return !1;
      for (let aD = 0; aD < DD.length; aD++) {
        let cD = DD[aD],
          mD = ED[aD];
        if (cD.from != mD.from || cD.to != mD.to || cD.direction != mD.direction || !WE(cD.inner, mD.inner)) return !1
      }
      return !0
    }
    const wE = [];

    function ME(DD, ED, aD, cD, mD, kD, TD) {
      let vD = cD % 2 ? 2 : 1;
      if (cD % 2 == mD % 2)
        for (let nD = ED, sD = 0; nD < aD;) {
          let ED = !0,
            ID = !1;
          if (sD == kD.length || nD < kD[sD].from) {
            let DD = wE[nD];
            DD != vD && (ED = !1, ID = 16 == DD)
          }
          let uD = ED || 1 != vD ? null : [],
            yD = ED ? cD : cD + 1,
            SD = nD;
          DD: for (;;)
            if (sD < kD.length && SD == kD[sD].from) {
              if (ID) break DD;
              let CD = kD[sD];
              if (!ED)
                for (let DD = CD.to, ED = sD + 1;;) {
                  if (DD == aD) break DD;
                  if (!(ED < kD.length && kD[ED].from == DD)) {
                    if (wE[DD] == vD) break DD;
                    break
                  }
                  DD = kD[ED++].to
                }
              if (sD++, uD) uD.push(CD);
              else {
                CD.from > nD && TD.push(new bE(nD, CD.from, yD)), AE(DD, CD.direction == IE != !(yD % 2) ? cD + 1 : cD, mD, CD.inner, CD.from, CD.to, TD), nD = CD.to
              }
              SD = CD.to
            } else {
              if (SD == aD || (ED ? wE[SD] != vD : wE[SD] == vD)) break;
              SD++
            } uD ? ME(DD, nD, SD, cD + 1, mD, uD, TD) : nD < SD && TD.push(new bE(nD, SD, yD)), nD = SD
        } else
          for (let nD = aD, sD = kD.length; nD > ED;) {
            let aD = !0,
              ID = !1;
            if (!sD || nD > kD[sD - 1].to) {
              let DD = wE[nD - 1];
              DD != vD && (aD = !1, ID = 16 == DD)
            }
            let uD = aD || 1 != vD ? null : [],
              yD = aD ? cD : cD + 1,
              SD = nD;
            DD: for (;;)
              if (sD && SD == kD[sD - 1].to) {
                if (ID) break DD;
                let CD = kD[--sD];
                if (!aD)
                  for (let DD = CD.from, aD = sD;;) {
                    if (DD == ED) break DD;
                    if (!aD || kD[aD - 1].to != DD) {
                      if (wE[DD - 1] == vD) break DD;
                      break
                    }
                    DD = kD[--aD].from
                  }
                if (uD) uD.push(CD);
                else {
                  CD.to < nD && TD.push(new bE(CD.to, nD, yD)), AE(DD, CD.direction == IE != !(yD % 2) ? cD + 1 : cD, mD, CD.inner, CD.from, CD.to, TD), nD = CD.from
                }
                SD = CD.from
              } else {
                if (SD == ED || (aD ? wE[SD - 1] != vD : wE[SD - 1] == vD)) break;
                SD--
              } uD ? ME(DD, SD, nD, cD + 1, mD, uD, TD) : SD < nD && TD.push(new bE(SD, nD, yD)), nD = SD
          }
    }

    function AE(DD, ED, aD, cD, mD, kD, TD) {
      let vD = ED % 2 ? 2 : 1;
      ! function(DD, ED, aD, cD, mD) {
        for (let kD = 0; kD <= cD.length; kD++) {
          let TD = kD ? cD[kD - 1].to : ED,
            vD = kD < cD.length ? cD[kD].from : aD,
            nD = kD ? 256 : mD;
          for (let ED = TD, aD = nD, cD = nD; ED < vD; ED++) {
            let mD = VE(DD.charCodeAt(ED));
            512 == mD ? mD = aD : 8 == mD && 4 == cD && (mD = 16), wE[ED] = 4 == mD ? 2 : mD, 7 & mD && (cD = mD), aD = mD
          }
          for (let DD = TD, ED = nD, cD = nD; DD < vD; DD++) {
            let mD = wE[DD];
            if (128 == mD) DD < vD - 1 && ED == wE[DD + 1] && 24 & ED ? mD = wE[DD] = ED : wE[DD] = 256;
            else if (64 == mD) {
              let mD = DD + 1;
              for (; mD < vD && 64 == wE[mD];) mD++;
              let kD = DD && 8 == ED || mD < aD && 8 == wE[mD] ? 1 == cD ? 1 : 8 : 256;
              for (let ED = DD; ED < mD; ED++) wE[ED] = kD;
              DD = mD - 1
            } else 8 == mD && 1 == cD && (wE[DD] = 1);
            ED = mD, 7 & mD && (cD = mD)
          }
        }
      }(DD, mD, kD, cD, vD),
      function(DD, ED, aD, cD, mD) {
        let kD = 1 == mD ? 2 : 1;
        for (let TD = 0, vD = 0, nD = 0; TD <= cD.length; TD++) {
          let sD = TD ? cD[TD - 1].to : ED,
            ID = TD < cD.length ? cD[TD].from : aD;
          for (let ED, aD, cD, TD = sD; TD < ID; TD++)
            if (aD = FE[ED = DD.charCodeAt(TD)])
              if (aD < 0) {
                for (let DD = vD - 3; DD >= 0; DD -= 3)
                  if (jE[DD + 1] == -aD) {
                    let ED = jE[DD + 2],
                      aD = 2 & ED ? mD : 4 & ED ? 1 & ED ? kD : mD : 0;
                    aD && (wE[TD] = wE[jE[DD]] = aD), vD = DD;
                    break
                  }
              } else {
                if (189 == jE.length) break;
                jE[vD++] = TD, jE[vD++] = ED, jE[vD++] = nD
              }
          else if (2 == (cD = wE[TD]) || 1 == cD) {
            let DD = cD == mD;
            nD = DD ? 0 : 1;
            for (let ED = vD - 3; ED >= 0; ED -= 3) {
              let aD = jE[ED + 2];
              if (2 & aD) break;
              if (DD) jE[ED + 2] |= 2;
              else {
                if (4 & aD) break;
                jE[ED + 2] |= 4
              }
            }
          }
        }
      }(DD, mD, kD, cD, vD),
      function(DD, ED, aD, cD) {
        for (let mD = 0, kD = cD; mD <= aD.length; mD++) {
          let TD = mD ? aD[mD - 1].to : DD,
            vD = mD < aD.length ? aD[mD].from : ED;
          for (let nD = TD; nD < vD;) {
            let TD = wE[nD];
            if (256 == TD) {
              let TD = nD + 1;
              for (;;)
                if (TD == vD) {
                  if (mD == aD.length) break;
                  TD = aD[mD++].to, vD = mD < aD.length ? aD[mD].from : ED
                } else {
                  if (256 != wE[TD]) break;
                  TD++
                } let sD = 1 == kD,
                ID = sD == (1 == (TD < ED ? wE[TD] : cD)) ? sD ? 1 : 2 : cD;
              for (let ED = TD, cD = mD, kD = cD ? aD[cD - 1].to : DD; ED > nD;) ED == kD && (ED = aD[--cD].from, kD = cD ? aD[cD - 1].to : DD), wE[--ED] = ID;
              nD = TD
            } else kD = TD, nD++
          }
        }
      }(mD, kD, cD, vD), ME(DD, mD, kD, ED, aD, cD, TD)
    }

    function PE(DD, ED, aD) {
      if (!DD) return [new bE(0, 0, ED == uE ? 1 : 0)];
      if (ED == IE && !aD.length && !eE.test(DD)) return NE(DD.length);
      if (aD.length)
        for (; DD.length > wE.length;) wE[wE.length] = 256;
      let cD = [],
        mD = ED == IE ? 0 : 1;
      return AE(DD, mD, mD, aD, 0, DD.length, cD), cD
    }

    function NE(DD) {
      return [new bE(0, DD, 0)]
    }
    let GE = "";

    function tE(DD, ED, aD, mD, kD) {
      var TD;
      let vD = mD.head - DD.from,
        nD = bE.find(ED, vD, null !== (TD = mD.bidiLevel) && void 0 !== TD ? TD : -1, mD.assoc),
        sD = ED[nD],
        ID = sD.side(kD, aD);
      if (vD == ID) {
        let DD = nD += kD ? 1 : -1;
        if (DD < 0 || DD >= ED.length) return null;
        sD = ED[nD = DD], vD = sD.side(!kD, aD), ID = sD.side(kD, aD)
      }
      let uD = (0, cD.Y)(DD.text, vD, sD.forward(kD, aD));
      (uD < sD.from || uD > sD.to) && (uD = ID), GE = DD.text.slice(Math.min(vD, uD), Math.max(vD, uD));
      let yD = nD == (kD ? ED.length - 1 : 0) ? null : ED[nD + (kD ? 1 : -1)];
      return yD && uD == ID && yD.level + (kD ? 0 : 1) < sD.level ? cD.n.cursor(yD.side(!kD, aD) + DD.from, yD.forward(kD, aD) ? 1 : -1, yD.level) : cD.n.cursor(uD + DD.from, sD.forward(kD, aD) ? -1 : 1, sD.level)
    }

    function KE(DD, ED, aD) {
      for (let cD = ED; cD < aD; cD++) {
        let ED = VE(DD.charCodeAt(cD));
        if (1 == ED) return IE;
        if (2 == ED || 4 == ED) return uE
      }
      return IE
    }
    const HE = cD.p.define(),
      QE = cD.p.define(),
      rE = cD.p.define(),
      qE = cD.p.define(),
      BE = cD.p.define(),
      JE = cD.p.define(),
      RE = cD.p.define(),
      XE = cD.p.define(),
      oE = cD.p.define(),
      LE = cD.p.define({
        combine: DD => DD.some((DD => DD))
      }),
      xE = cD.p.define({
        combine: DD => DD.some((DD => DD))
      }),
      iE = cD.p.define();
    class zE {
      constructor(DD, ED, aD, cD, mD) {
        let kD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = DD, this.y = ED, this.x = aD, this.yMargin = cD, this.xMargin = mD, this.isSnapshot = kD
      }
      map(DD) {
        return DD.empty ? this : new zE(this.range.map(DD), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(DD) {
        return this.range.to <= DD.doc.length ? this : new zE(cD.n.cursor(DD.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const fE = cD.E.define({
        map: (DD, ED) => DD.map(ED)
      }),
      lE = cD.E.define();

    function hE(DD, ED, aD) {
      let cD = DD.facet(qE);
      cD.length ? cD[0](ED) : window.onerror && window.onerror(String(ED), aD, void 0, void 0, ED) || (aD ? console.error(aD + ":", ED) : console.error(ED))
    }
    const YE = cD.p.define({
      combine: DD => !DD.length || DD[0]
    });
    let UE = 0;
    const pE = cD.p.define({
      combine: DD => DD.filter(((ED, aD) => {
        for (let cD = 0; cD < aD; cD++)
          if (DD[cD].plugin == ED.plugin) return !1;
        return !0
      }))
    });
    class gE {
      constructor(DD, ED, aD, cD, mD) {
        this.id = DD, this.create = ED, this.domEventHandlers = aD, this.domEventObservers = cD, this.baseExtensions = mD(this), this.extension = this.baseExtensions.concat(pE.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(DD) {
        return this.baseExtensions.concat(pE.of({
          plugin: this,
          arg: DD
        }))
      }
      static define(DD, ED) {
        const {
          eventHandlers: aD,
          eventObservers: cD,
          provide: mD,
          AE: kD
        } = ED || {};
        return new gE(UE++, DD, aD, cD, (DD => {
          let ED = [];
          return kD && ED.push(Da.of((ED => {
            let aD = ED.plugin(DD);
            return aD ? kD(aD) : rD.none
          }))), mD && ED.push(mD(DD)), ED
        }))
      }
      static fromClass(DD, ED) {
        return gE.define(((ED, aD) => new DD(ED, aD)), ED)
      }
    }
    class ZE {
      constructor(DD) {
        this.spec = DD, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(DD) {
        if (this.value) {
          if (this.mustUpdate) {
            let DD = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(DD)
            } catch (ED) {
              if (hE(DD.state, ED, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (aD) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(DD, this.spec.arg)
        } catch (ED) {
          hE(DD.state, ED, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(DD) {
        var ED;
        if (null === (ED = this.value) || void 0 === ED ? void 0 : ED.destroy) try {
          this.value.destroy()
        } catch (aD) {
          hE(DD.state, aD, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const OE = cD.p.define(),
      dE = cD.p.define(),
      Da = cD.p.define(),
      Ea = cD.p.define(),
      aa = cD.p.define(),
      ca = cD.p.define(),
      ma = cD.p.define();

    function ka(DD, ED) {
      let aD = DD.state.facet(ma);
      if (!aD.length) return aD;
      let mD = aD.map((ED => ED instanceof Function ? ED(DD) : ED)),
        kD = [];
      return cD.z.spans(mD, ED.from, ED.to, {
        point() {},
        span(DD, aD, cD, mD) {
          let TD = DD - ED.from,
            vD = aD - ED.from,
            nD = kD;
          for (let kD = cD.length - 1; kD >= 0; kD--, mD--) {
            let DD, aD = cD[kD].spec.bidiIsolate;
            if (null == aD && (aD = KE(ED.text, TD, vD)), mD > 0 && nD.length && (DD = nD[nD.length - 1]).to == TD && DD.direction == aD) DD.to = vD, nD = DD.inner;
            else {
              let DD = {
                from: TD,
                to: vD,
                direction: aD,
                inner: []
              };
              nD.push(DD), nD = DD.inner
            }
          }
        }
      }), kD
    }
    const Ta = cD.p.define();

    function va(DD) {
      let ED = 0,
        aD = 0,
        cD = 0,
        mD = 0;
      for (let kD of DD.state.facet(Ta)) {
        let TD = kD(DD);
        TD && (null != TD.left && (ED = Math.max(ED, TD.left)), null != TD.right && (aD = Math.max(aD, TD.right)), null != TD.top && (cD = Math.max(cD, TD.top)), null != TD.bottom && (mD = Math.max(mD, TD.bottom)))
      }
      return {
        left: ED,
        right: aD,
        top: cD,
        bottom: mD
      }
    }
    const na = cD.p.define();
    class sa {
      constructor(DD, ED, aD, cD) {
        this.fromA = DD, this.toA = ED, this.fromB = aD, this.toB = cD
      }
      join(DD) {
        return new sa(Math.min(this.fromA, DD.fromA), Math.max(this.toA, DD.toA), Math.min(this.fromB, DD.fromB), Math.max(this.toB, DD.toB))
      }
      addToSet(DD) {
        let ED = DD.length,
          aD = this;
        for (; ED > 0; ED--) {
          let cD = DD[ED - 1];
          if (!(cD.fromA > aD.toA)) {
            if (cD.toA < aD.fromA) break;
            aD = aD.join(cD), DD.splice(ED - 1, 1)
          }
        }
        return DD.splice(ED, 0, aD), DD
      }
      static extendWithRanges(DD, ED) {
        if (0 == ED.length) return DD;
        let aD = [];
        for (let cD = 0, mD = 0, kD = 0;;) {
          let TD = cD < DD.length ? DD[cD].fromB : 1e9,
            vD = mD < ED.length ? ED[mD] : 1e9,
            nD = Math.min(TD, vD);
          if (1e9 == nD) break;
          let sD = nD + kD,
            ID = nD,
            uD = sD;
          for (;;)
            if (mD < ED.length && ED[mD] <= ID) {
              let aD = ED[mD + 1];
              mD += 2, ID = Math.max(ID, aD);
              for (let ED = cD; ED < DD.length && DD[ED].fromB <= ID; ED++) kD = DD[ED].toA - DD[ED].toB;
              uD = Math.max(uD, aD + kD)
            } else {
              if (!(cD < DD.length && DD[cD].fromB <= ID)) break;
              {
                let ED = DD[cD++];
                ID = Math.max(ID, ED.toB), uD = Math.max(uD, ED.toA), kD = ED.toA - ED.toB
              }
            } aD.push(new sa(sD, uD, nD, ID))
        }
        return aD
      }
    }
    class Ia {
      constructor(DD, ED, aD) {
        this.view = DD, this.state = ED, this.transactions = aD, this.flags = 0, this.startState = DD.state, this.changes = cD.ChangeSet.empty(this.startState.doc.length);
        for (let cD of aD) this.changes = this.changes.compose(cD.changes);
        let mD = [];
        this.changes.iterChangedRanges(((DD, ED, aD, cD) => mD.push(new sa(DD, ED, aD, cD)))), this.changedRanges = mD
      }
      static create(DD, ED, aD) {
        return new Ia(DD, ED, aD)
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
        return this.transactions.some((DD => DD.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const ua = [];
    class ya {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = DD, this.length = ED, this.flags = aD, this.parent = null, DD.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return ua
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
      sync(DD) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let DD = this.domAttrs;
          DD && function(DD, ED) {
            for (let aD = DD.attributes.length - 1; aD >= 0; aD--) {
              let cD = DD.attributes[aD].name;
              null == ED[cD] && DD.removeAttribute(cD)
            }
            for (let aD in ED) {
              let cD = ED[aD];
              "style" == aD ? DD.style.cssText = cD : DD.getAttribute(aD) != cD && DD.setAttribute(aD, cD)
            }
          }(this.dom, DD)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(DD) {
        this.dom = DD, DD.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let aD of this.children) {
          if (aD == DD) return ED;
          ED += aD.length + aD.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(DD) {
        return this.posBefore(DD) + DD.length
      }
      covers(DD) {
        return !0
      }
      coordsIn(DD, ED) {
        return null
      }
      domPosFor(DD, ED) {
        let aD = lD(this.dom),
          cD = this.length ? DD > 0 : ED > 0;
        return new nE(this.parent.dom, aD + (cD ? 1 : 0), 0 == DD || DD == this.length)
      }
      markDirty(DD) {
        this.flags &= -3, DD && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let DD = this; DD; DD = DD.parent)
          if (DD instanceof Fa) return DD;
        return null
      }
      static get(DD) {
        return DD.cmTile
      }
    }
    class Sa extends ya {
      constructor(DD) {
        super(DD, 0), this._children = []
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
      append(DD) {
        this.children.push(DD), DD.parent = this
      }
      sync(DD) {
        if (2 & this.flags) return;
        super.sync(DD);
        let ED, aD = this.dom,
          cD = null,
          mD = (null === DD || void 0 === DD ? void 0 : DD.node) == aD ? DD : null,
          kD = 0;
        for (let TD of this.children) {
          if (TD.sync(DD), kD += TD.length + TD.breakAfter, ED = cD ? cD.nextSibling : aD.firstChild, mD && ED != TD.dom && (mD.written = !0), TD.dom.parentNode == aD)
            for (; ED && ED != TD.dom;) ED = Ca(ED);
          else aD.insertBefore(TD.dom, ED);
          cD = TD.dom
        }
        for (ED = cD ? cD.nextSibling : aD.firstChild, mD && ED && (mD.written = !0); ED;) ED = Ca(ED);
        this.length = kD
      }
    }

    function Ca(DD) {
      let ED = DD.nextSibling;
      return DD.parentNode.removeChild(DD), ED
    }
    class Fa extends Sa {
      constructor(DD, ED) {
        super(ED), this.view = DD
      }
      owns(DD) {
        for (; DD; DD = DD.parent)
          if (DD == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(DD) {
        for (;;) {
          if (!DD) return null;
          let ED = ya.get(DD);
          if (ED && this.owns(ED)) return ED;
          DD = DD.parentNode
        }
      }
      blockTiles(DD) {
        for (let ED = [], aD = this, cD = 0, mD = 0;;)
          if (cD == aD.children.length) {
            if (!ED.length) return;
            aD = aD.parent, aD.breakAfter && mD++, cD = ED.pop()
          } else {
            let kD = aD.children[cD++];
            if (kD instanceof ja) ED.push(cD), aD = kD, cD = 0;
            else {
              let ED = mD + kD.length,
                aD = DD(kD, mD);
              if (void 0 !== aD) return aD;
              mD = ED + kD.breakAfter
            }
          }
      }
      resolveBlock(DD, ED) {
        let aD, cD, mD = -1,
          kD = -1;
        if (this.blockTiles(((TD, vD) => {
            let nD = vD + TD.length;
            if (DD >= vD && DD <= nD) {
              if (TD.isWidget() && ED >= -1 && ED <= 1) {
                if (32 & TD.flags) return !0;
                16 & TD.flags && (aD = void 0)
              }(vD < DD || DD == nD && (ED < -1 ? TD.length : TD.covers(1))) && (!aD || !TD.isWidget() && aD.isWidget()) && (aD = TD, mD = DD - vD), (nD > DD || DD == vD && (ED > 1 ? TD.length : TD.covers(-1))) && (!cD || !TD.isWidget() && cD.isWidget()) && (cD = TD, kD = DD - vD)
            }
          })), !aD && !cD) throw new Error("No tile at position " + DD);
        return aD && ED < 0 || !cD ? {
          tile: aD,
          offset: mD
        } : {
          tile: cD,
          offset: kD
        }
      }
    }
    class ja extends Sa {
      constructor(DD, ED) {
        super(DD), this.wrapper = ED
      }
      isBlock() {
        return !0
      }
      covers(DD) {
        return !!this.children.length && (DD < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (DD, ED) {
        let aD = new ja(ED || document.createElement(DD.tagName), DD);
        return ED || (aD.flags |= 4), aD
      }
    }
    class Va extends Sa {
      constructor(DD, ED) {
        super(DD), this.attrs = ED
      }
      isLine() {
        return !0
      }
      static start(DD, ED, aD) {
        let cD = new Va(ED || document.createElement("div"), DD);
        return ED && aD || (cD.flags |= 4), cD
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(DD, ED, aD) {
        let cD = null,
          mD = -1,
          kD = null,
          TD = -1;
        ! function DD(vD, nD) {
          for (let sD = 0, ID = 0; sD < vD.children.length && ID <= nD; sD++) {
            let uD = vD.children[sD],
              yD = ID + uD.length;
            yD >= nD && (uD.isComposite() ? DD(uD, nD - ID) : (!kD || kD.isHidden && (ED > 0 || aD && ea(kD, uD))) && (yD > nD || 32 & uD.flags) ? (kD = uD, TD = nD - ID) : (ID < nD || 16 & uD.flags && !uD.isHidden) && (cD = uD, mD = nD - ID)), ID = yD
          }
        }(this, DD);
        let vD = (ED < 0 ? cD : kD) || cD || kD;
        return vD ? {
          tile: vD,
          offset: vD == cD ? mD : TD
        } : null
      }
      coordsIn(DD, ED) {
        let aD = this.resolveInline(DD, ED, !0);
        return aD ? aD.tile.coordsIn(Math.max(0, aD.offset), ED) : function(DD) {
          let ED = DD.dom.lastChild;
          if (!ED) return DD.dom.getBoundingClientRect();
          let aD = zD(ED);
          return aD[aD.length - 1] || null
        }(this)
      }
      domIn(DD, ED) {
        let aD = this.resolveInline(DD, ED);
        if (aD) {
          let {
            tile: DD,
            offset: cD
          } = aD;
          if (this.dom.contains(DD.dom)) return DD.isText() ? new nE(DD.dom, Math.min(DD.dom.nodeValue.length, cD)) : DD.domPosFor(cD, 16 & DD.flags ? 1 : 32 & DD.flags ? -1 : ED);
          let mD = aD.tile.parent,
            kD = !1;
          for (let ED of mD.children) {
            if (kD) return new nE(ED.dom, 0);
            ED == aD.tile && (kD = !0)
          }
        }
        return new nE(this.dom, 0)
      }
    }

    function ea(DD, ED) {
      let aD = DD.coordsIn(0, 1),
        cD = ED.coordsIn(0, 1);
      return aD && cD && cD.top < aD.bottom
    }
    class ba extends Sa {
      constructor(DD, ED) {
        super(DD), this.mark = ED
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (DD, ED) {
        let aD = new ba(ED || document.createElement(DD.tagName), DD);
        return ED || (aD.flags |= 4), aD
      }
    }
    class Wa extends ya {
      constructor(DD, ED) {
        super(DD, ED.length), this.text = ED
      }
      sync(DD) {
        2 & this.flags || (super.sync(DD), this.dom.nodeValue != this.text && (DD && DD.node == this.dom && (DD.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(DD, ED) {
        let aD = this.dom.nodeValue.length;
        DD > aD && (DD = aD);
        let cD = DD,
          mD = DD,
          kD = 0;
        0 == DD && ED < 0 || DD == aD && ED >= 0 ? AD.chrome || AD.gecko || (DD ? (cD--, kD = 1) : mD < aD && (mD++, kD = -1)) : ED < 0 ? cD-- : mD < aD && mD++;
        let TD = cE(this.dom, cD, mD).getClientRects();
        if (!TD.length) return null;
        let vD = TD[(kD ? kD < 0 : ED >= 0) ? 0 : TD.length - 1];
        return AD.safari && !kD && 0 == vD.width && (vD = Array.prototype.find.call(TD, (DD => DD.width)) || vD), kD ? pD(vD, kD < 0) : vD || null
      }
      static of (DD, ED) {
        let aD = new Wa(ED || document.createTextNode(DD), DD);
        return ED || (aD.flags |= 2), aD
      }
    }
    class wa extends ya {
      constructor(DD, ED, aD, cD) {
        super(DD, ED, cD), this.widget = aD
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(DD) {
        return !(48 & this.flags) && (this.flags & (DD < 0 ? 64 : 128)) > 0
      }
      coordsIn(DD, ED) {
        return this.coordsInWidget(DD, ED, !1)
      }
      coordsInWidget(DD, ED, aD) {
        let cD = this.widget.coordsAt(this.dom, DD, ED);
        if (cD) return cD;
        if (aD) return pD(this.dom.getBoundingClientRect(), this.length ? 0 == DD : ED <= 0);
        {
          let ED = this.dom.getClientRects(),
            aD = null;
          if (!ED.length) return null;
          let cD = !!(16 & this.flags) || !(32 & this.flags) && DD > 0;
          for (let mD = cD ? ED.length - 1 : 0; aD = ED[mD], !(DD > 0 ? 0 == mD : mD == ED.length - 1 || aD.top < aD.bottom); mD += cD ? -1 : 1);
          return pD(aD, !cD)
        }
      }
      get overrideDOMText() {
        if (!this.length) return cD.H.empty;
        let {
          root: DD
        } = this;
        if (!DD) return cD.H.empty;
        let ED = this.posAtStart;
        return DD.view.state.doc.slice(ED, ED + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (DD, ED, aD, cD, mD) {
        return mD || (mD = DD.toDOM(ED), DD.editable || (mD.contentEditable = "false")), new wa(mD, aD, DD, cD)
      }
    }
    class Ma extends ya {
      constructor(DD) {
        let ED = document.createElement("img");
        ED.className = "cm-widgetBuffer", ED.setAttribute("aria-hidden", "true"), super(ED, 0, DD)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return cD.H.empty
      }
      coordsIn(DD) {
        return this.dom.getBoundingClientRect()
      }
    }
    class Aa {
      constructor(DD) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = DD
      }
      advance(DD, ED, aD) {
        let {
          tile: cD,
          index: mD,
          beforeBreak: kD,
          parents: TD
        } = this;
        for (; DD || ED > 0;)
          if (cD.isComposite())
            if (kD) {
              if (!DD) break;
              aD && aD.break(), DD--, kD = !1
            } else if (mD == cD.children.length) {
          if (!DD && !TD.length) break;
          aD && aD.leave(cD), kD = !!cD.breakAfter, ({
            tile: cD,
            index: mD
          } = TD.pop()), mD++
        } else {
          let vD = cD.children[mD],
            nD = vD.breakAfter;
          !(ED > 0 ? vD.length <= DD : vD.length < DD) || aD && !1 === aD.skip(vD, 0, vD.length) && vD.isComposite ? (TD.push({
            tile: cD,
            index: mD
          }), cD = vD, mD = 0, aD && vD.isComposite() && aD.enter(vD)) : (kD = !!nD, mD++, DD -= vD.length)
        } else if (mD == cD.length) kD = !!cD.breakAfter, ({
          tile: cD,
          index: mD
        } = TD.pop()), mD++;
        else {
          if (!DD) break;
          {
            let ED = Math.min(DD, cD.length - mD);
            aD && aD.skip(cD, mD, mD + ED), DD -= ED, mD += ED
          }
        }
        return this.tile = cD, this.index = mD, this.beforeBreak = kD, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Pa {
      constructor(DD, ED, aD, cD) {
        this.from = DD, this.to = ED, this.wrapper = aD, this.rank = cD
      }
    }
    class Na {
      constructor(DD, ED, aD) {
        this.cache = DD, this.root = ED, this.blockWrappers = aD, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(DD, ED, aD, cD) {
        var mD;
        this.flushBuffer();
        let kD = this.ensureMarks(ED, aD),
          TD = kD.lastChild;
        if (TD && TD.isText() && !(8 & TD.flags) && TD.length + DD.length < 512) {
          this.cache.reused.set(TD, 2), (kD.children[kD.children.length - 1] = new Wa(TD.dom, TD.text + DD)).parent = kD
        } else kD.append(cD || Wa.of(DD, null === (mD = this.cache.find(Wa)) || void 0 === mD ? void 0 : mD.dom));
        this.pos += DD.length, this.afterWidget = null
      }
      addComposition(DD, ED) {
        let aD = this.curLine;
        aD.dom != ED.line.dom && (aD.setDOM(this.cache.reused.has(ED.line) ? qa(ED.line.dom) : ED.line.dom), this.cache.reused.set(ED.line, 2));
        let cD = aD;
        for (let TD = ED.marks.length - 1; TD >= 0; TD--) {
          let DD = ED.marks[TD],
            aD = cD.lastChild;
          if (aD instanceof ba && aD.mark.eq(DD.mark)) aD.dom != DD.dom && aD.setDOM(qa(DD.dom)), cD = aD;
          else {
            if (this.cache.reused.get(DD)) {
              let ED = ya.get(DD.dom);
              ED && ED.setDOM(qa(DD.dom))
            }
            let ED = ba.of(DD.mark, DD.dom);
            cD.append(ED), cD = ED
          }
          this.cache.reused.set(DD, 2)
        }
        let mD = ya.get(DD.text);
        mD && this.cache.reused.set(mD, 2);
        let kD = new Wa(DD.text, DD.text.nodeValue);
        kD.flags |= 8, cD.append(kD)
      }
      addInlineWidget(DD, ED, aD) {
        let cD = this.afterWidget && 48 & DD.flags && (48 & this.afterWidget.flags) == (48 & DD.flags);
        cD || this.flushBuffer();
        let mD = this.ensureMarks(ED, aD);
        cD || 16 & DD.flags || mD.append(this.getBuffer(1)), mD.append(DD), this.pos += DD.length, this.afterWidget = DD
      }
      addMark(DD, ED, aD) {
        this.flushBuffer(), this.ensureMarks(ED, aD).append(DD), this.pos += DD.length, this.afterWidget = null
      }
      addBlockWidget(DD) {
        this.getBlockPos().append(DD), this.pos += DD.length, this.lastBlock = DD, this.endLine()
      }
      continueWidget(DD) {
        (this.afterWidget || this.lastBlock).length += DD, this.pos += DD
      }
      addLineStart(DD, ED) {
        var aD;
        DD || (DD = ra);
        let cD = Va.start(DD, ED || (null === (aD = this.cache.find(Va)) || void 0 === aD ? void 0 : aD.dom), !!ED);
        this.getBlockPos().append(this.lastBlock = this.curLine = cD)
      }
      addLine(DD) {
        this.getBlockPos().append(DD), this.pos += DD.length, this.lastBlock = DD, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(DD) {
        this.blockPosCovered() || this.addLineStart(DD)
      }
      ensureLine(DD) {
        this.curLine || this.addLineStart(DD)
      }
      ensureMarks(DD, ED) {
        var aD;
        let cD = this.curLine;
        for (let mD = DD.length - 1; mD >= 0; mD--) {
          let kD, TD = DD[mD];
          if (ED > 0 && (kD = cD.lastChild) && kD instanceof ba && kD.mark.eq(TD)) cD = kD, ED--;
          else {
            let DD = ba.of(TD, null === (aD = this.cache.find(ba, (DD => DD.mark.eq(TD)))) || void 0 === aD ? void 0 : aD.dom);
            cD.append(DD), cD = DD, ED = 0
          }
        }
        return cD
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let DD = this.curLine.lastChild;
          DD && Qa(this.curLine, !1) && ("BR" == DD.dom.nodeName || !DD.isWidget() || AD.ios && Qa(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Ja, 0, 32) || new wa(Ja.toDOM(), 0, Ja, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let DD = this.wrappers.length - 1; DD >= 0; DD--) this.wrappers[DD].to < this.pos && this.wrappers.splice(DD, 1);
        for (let DD = this.blockWrappers; DD.value && DD.from <= this.pos; DD.next())
          if (DD.to >= this.pos) {
            let ED = new Pa(DD.from, DD.to, DD.value, DD.rank),
              aD = this.wrappers.length;
            for (; aD > 0 && (this.wrappers[aD - 1].rank - ED.rank || this.wrappers[aD - 1].to - ED.to) < 0;) aD--;
            this.wrappers.splice(aD, 0, ED)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var DD;
        this.updateBlockWrappers();
        let ED = this.root;
        for (let aD of this.wrappers) {
          let cD = ED.lastChild;
          if (aD.from < this.pos && cD instanceof ja && cD.wrapper.eq(aD.wrapper)) ED = cD;
          else {
            let cD = ja.of(aD.wrapper, null === (DD = this.cache.find(ja, (DD => DD.wrapper.eq(aD.wrapper)))) || void 0 === DD ? void 0 : DD.dom);
            ED.append(cD), ED = cD
          }
        }
        return ED
      }
      blockPosCovered() {
        let DD = this.lastBlock;
        return null != DD && !DD.breakAfter && (!DD.isWidget() || (160 & DD.flags) > 0)
      }
      getBuffer(DD) {
        let ED = 2 | (DD < 0 ? 16 : 32),
          aD = this.cache.find(Ma, void 0, 1);
        return aD && (aD.flags = ED), aD || new Ma(ED)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class Ga {
      constructor(DD) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = DD.iter()
      }
      skip(DD) {
        this.textOff + DD <= this.text.length ? this.textOff += DD : (this.skipCount += DD - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(DD) {
        if (this.textOff == this.text.length) {
          let {
            value: ED,
            lineBreak: aD,
            done: cD
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, cD) throw new Error("Ran out of text content when drawing inline views");
          this.text = ED;
          let mD = this.textOff = Math.min(DD, ED.length);
          return aD ? null : ED.slice(0, mD)
        }
        let ED = Math.min(this.text.length, this.textOff + DD),
          aD = this.text.slice(this.textOff, ED);
        return this.textOff = ED, aD
      }
    }
    const ta = [wa, Va, Wa, ba, Ma, ja, Fa];
    for (let qT = 0; qT < ta.length; qT++) ta[qT].bucket = qT;
    class Ka {
      constructor(DD) {
        this.view = DD, this.buckets = ta.map((() => [])), this.index = ta.map((() => 0)), this.reused = new Map
      }
      add(DD) {
        let ED = DD.constructor.bucket,
          aD = this.buckets[ED];
        aD.length < 6 ? aD.push(DD) : aD[this.index[ED] = (this.index[ED] + 1) % 6] = DD
      }
      find(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          cD = DD.bucket,
          mD = this.buckets[cD],
          kD = this.index[cD];
        for (let TD = mD.length - 1; TD >= 0; TD--) {
          let DD = (TD + kD) % mD.length,
            vD = mD[DD];
          if ((!ED || ED(vD)) && !this.reused.has(vD)) return mD.splice(DD, 1), DD < kD && this.index[cD]--, this.reused.set(vD, aD), vD
        }
        return null
      }
      findWidget(DD, ED, aD) {
        let cD = this.buckets[0];
        if (cD.length)
          for (let mD = 0, kD = 0;; mD++) {
            if (mD == cD.length) {
              if (kD) return null;
              kD = 1, mD = 0
            }
            let TD = cD[mD];
            if (!this.reused.has(TD) && (0 == kD ? TD.widget.compare(DD) : TD.widget.constructor == DD.constructor && DD.updateDOM(TD.dom, this.view, TD.widget))) return cD.splice(mD, 1), mD < this.index[0] && this.index[0]--, TD.widget == DD && TD.length == ED && (497 & TD.flags) == aD ? (this.reused.set(TD, 1), TD) : (this.reused.set(TD, 2), new wa(TD.dom, ED, DD, -498 & TD.flags | aD))
          }
      }
      reuse(DD) {
        return this.reused.set(DD, 1), DD
      }
      maybeReuse(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(DD)) return this.reused.set(DD, ED), DD.dom
      }
      clear() {
        for (let DD = 0; DD < this.buckets.length; DD++) this.buckets[DD].length = this.index[DD] = 0
      }
    }
    class Ha {
      constructor(DD, ED, aD, mD, kD) {
        this.view = DD, this.AE = mD, this.disallowBlockEffectsFor = kD, this.openWidget = !1, this.openMarks = 0, this.cache = new Ka(DD), this.text = new Ga(DD.state.doc), this.builder = new Na(this.cache, new Fa(DD, DD.contentDOM), cD.z.iter(aD)), this.cache.reused.set(ED, 2), this.old = new Aa(ED), this.reuseWalker = {
          skip: (DD, ED, aD) => {
            if (this.cache.add(DD), DD.isComposite()) return !1
          },
          enter: DD => this.cache.add(DD),
          leave: () => {},
          break: () => {}
        }
      }
      run(DD, ED) {
        let aD = ED && this.getCompositionContext(ED.text);
        for (let cD = 0, mD = 0, kD = 0;;) {
          let TD = kD < DD.length ? DD[kD++] : null,
            vD = TD ? TD.fromA : this.old.root.length;
          if (vD > cD) {
            let DD = vD - cD;
            this.preserve(DD, !kD, !TD), cD = vD, mD += DD
          }
          if (!TD) break;
          ED && TD.fromA <= ED.range.fromA && TD.toA >= ED.range.toA ? (this.forward(TD.fromA, ED.range.fromA, ED.range.fromA < ED.range.toA ? 1 : -1), this.emit(mD, ED.range.fromB), this.cache.clear(), this.builder.addComposition(ED, aD), this.text.skip(ED.range.toB - ED.range.fromB), this.forward(ED.range.fromA, TD.toA), this.emit(ED.range.toB, TD.toB)) : (this.forward(TD.fromA, TD.toA), this.emit(mD, TD.toB)), mD = TD.toB, cD = TD.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(DD, ED, aD) {
        let cD = function(DD) {
            let ED = [];
            for (let aD = DD.parents.length; aD > 1; aD--) {
              let cD = aD == DD.parents.length ? DD.tile : DD.parents[aD].tile;
              cD instanceof ba && ED.push(cD.mark)
            }
            return ED
          }(this.old),
          mD = this.openMarks;
        this.old.advance(DD, aD ? 1 : -1, {
          skip: (DD, ED, aD) => {
            if (DD.isWidget())
              if (this.openWidget) this.builder.continueWidget(aD - ED);
              else {
                let kD = aD > 0 || ED < DD.length ? wa.of(DD.widget, this.view, aD - ED, 496 & DD.flags, this.cache.maybeReuse(DD)) : this.cache.reuse(DD);
                256 & kD.flags ? (kD.flags &= -2, this.builder.addBlockWidget(kD)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(kD, cD, mD), mD = cD.length)
              }
            else if (DD.isText()) this.builder.ensureLine(null), ED || aD != DD.length || this.cache.reused.has(DD) ? (this.cache.add(DD), this.builder.addText(DD.text.slice(ED, aD), cD, mD)) : this.builder.addText(DD.text, cD, mD, this.cache.reuse(DD)), mD = cD.length;
            else if (DD.isLine()) DD.flags &= -2, this.cache.reused.set(DD, 1), this.builder.addLine(DD);
            else if (DD instanceof Ma) this.cache.add(DD);
            else {
              if (!(DD instanceof ba)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(DD, cD, mD), this.cache.reused.set(DD, 1), mD = cD.length
            }
            this.openWidget = !1
          },
          enter: DD => {
            DD.isLine() ? this.builder.addLineStart(DD.attrs, this.cache.maybeReuse(DD)) : (this.cache.add(DD), DD instanceof ba && cD.unshift(DD.mark)), this.openWidget = !1
          },
          leave: DD => {
            DD.isLine() ? cD.length && (cD.length = mD = 0) : DD instanceof ba && (cD.shift(), mD = Math.min(mD, cD.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(DD)
      }
      emit(DD, ED) {
        let aD = null,
          mD = this.builder,
          kD = 0,
          TD = cD.z.spans(this.AE, DD, ED, {
            point: (DD, ED, cD, TD, vD, nD) => {
              if (cD instanceof JD) {
                if (this.disallowBlockEffectsFor[nD]) {
                  if (cD.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (ED > this.view.state.doc.lineAt(DD).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (kD = TD.length, vD > TD.length) mD.continueWidget(ED - DD);
                else {
                  let kD = cD.widget || (cD.block ? Ba.block : Ba.inline),
                    nD = function(DD) {
                      let ED = DD.isReplace ? (DD.startSide < 0 ? 64 : 0) | (DD.endSide > 0 ? 128 : 0) : DD.startSide > 0 ? 32 : 16;
                      DD.block && (ED |= 256);
                      return ED
                    }(cD),
                    sD = this.cache.findWidget(kD, ED - DD, nD) || wa.of(kD, this.view, ED - DD, nD);
                  cD.block ? (cD.startSide > 0 && mD.addLineStartIfNotCovered(aD), mD.addBlockWidget(sD)) : (mD.ensureLine(aD), mD.addInlineWidget(sD, TD, vD))
                }
                aD = null
              } else aD = function(DD, ED) {
                let aD = ED.spec.attributes,
                  cD = ED.spec.class;
                if (!aD && !cD) return DD;
                DD || (DD = {
                  class: "cm-line"
                });
                aD && PD(aD, DD);
                cD && (DD.class += " " + cD);
                return DD
              }(aD, cD);
              ED > DD && this.text.skip(ED - DD)
            },
            span: (DD, ED, cD, kD) => {
              for (let TD = DD; TD < ED;) {
                let vD = this.text.next(Math.min(512, ED - TD));
                null == vD ? (mD.addLineStartIfNotCovered(aD), mD.addBreak(), TD++) : (mD.ensureLine(aD), mD.addText(vD, cD, TD == DD ? kD : cD.length), TD += vD.length), aD = null
              }
            }
          });
        mD.addLineStartIfNotCovered(aD), this.openWidget = TD > kD, this.openMarks = TD
      }
      forward(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        ED - DD <= 10 ? this.old.advance(ED - DD, aD, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(ED - DD - 10, -1), this.old.advance(5, aD, this.reuseWalker))
      }
      getCompositionContext(DD) {
        let ED = [],
          aD = null;
        for (let cD = DD.parentNode;; cD = cD.parentNode) {
          let DD = ya.get(cD);
          if (cD == this.view.contentDOM) break;
          DD instanceof ba ? ED.push(DD) : (null === DD || void 0 === DD ? void 0 : DD.isLine()) ? aD = DD : DD instanceof ja || ("DIV" != cD.nodeName || aD || cD == this.view.contentDOM ? aD || ED.push(ba.of(new qD({
            tagName: cD.nodeName.toLowerCase(),
            attributes: KD(cD)
          }), cD)) : aD = new Va(cD, ra))
        }
        return {
          line: aD,
          marks: ED
        }
      }
    }

    function Qa(DD, ED) {
      let aD = DD => {
        for (let cD of DD.children)
          if ((ED ? cD.isText() : cD.length) || aD(cD)) return !0;
        return !1
      };
      return aD(DD)
    }
    const ra = {
      class: "cm-line"
    };

    function qa(DD) {
      let ED = ya.get(DD);
      return ED && ED.setDOM(DD.cloneNode()), DD
    }
    class Ba extends HD {
      constructor(DD) {
        super(), this.tag = DD
      }
      eq(DD) {
        return DD.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(DD) {
        return DD.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    Ba.inline = new Ba("span"), Ba.block = new Ba("div");
    const Ja = new class extends HD {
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
    class Ra {
      constructor(DD) {
        this.view = DD, this.AE = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = rD.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new Fa(DD, DD.contentDOM), this.updateInner([new sa(0, 0, 0, DD.state.doc.length)], null)
      }
      update(DD) {
        var ED;
        let aD = DD.changedRanges;
        this.minWidth > 0 && aD.length && (aD.every((DD => {
          let {
            fromA: ED,
            toA: aD
          } = DD;
          return aD < this.minWidthFrom || ED > this.minWidthTo
        })) ? (this.minWidthFrom = DD.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = DD.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(DD);
        let mD = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (ED = this.domChanged) || void 0 === ED ? void 0 : ED.newSel) ? mD = this.domChanged.newSel.head : function(DD, ED) {
          let aD = !1;
          ED && DD.iterChangedRanges(((DD, cD) => {
            DD < ED.to && cD > ED.from && (aD = !0)
          }));
          return aD
        }(DD.changes, this.hasComposition) || DD.selectionSet || (mD = DD.state.selection.main.head));
        let kD = mD > -1 ? function(DD, ED, aD) {
          let cD = oa(DD, aD);
          if (!cD) return null;
          let {
            node: mD,
            from: kD,
            to: TD
          } = cD, vD = mD.nodeValue;
          if (/[\n\r]/.test(vD)) return null;
          if (DD.state.doc.sliceString(cD.from, cD.to) != vD) return null;
          let nD = ED.invertedDesc;
          return {
            range: new sa(nD.mapPos(kD), nD.mapPos(TD), kD, TD),
            text: mD
          }
        }(this.view, DD.changes, mD) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: ED,
            to: cD
          } = this.hasComposition;
          aD = new sa(ED, cD, DD.changes.mapPos(ED, -1), DD.changes.mapPos(cD, 1)).addToSet(aD.slice())
        }
        this.hasComposition = kD ? {
          from: kD.range.fromB,
          to: kD.range.toB
        } : null, (AD.ie || AD.chrome) && !kD && DD && DD.state.doc.lines != DD.startState.doc.lines && (this.forceSelection = !0);
        let TD = this.AE,
          vD = this.blockWrappers;
        this.updateDeco();
        let nD = function(DD, ED, aD) {
          let mD = new La;
          return cD.z.compare(DD, ED, aD, mD), mD.changes
        }(TD, this.AE, DD.changes);
        nD.length && (aD = sa.extendWithRanges(aD, nD));
        let sD = function(DD, ED, aD) {
          let mD = new xa;
          return cD.z.compare(DD, ED, aD, mD), mD.changes
        }(vD, this.blockWrappers, DD.changes);
        return sD.length && (aD = sa.extendWithRanges(aD, sD)), kD && !aD.some((DD => DD.fromA <= kD.range.fromA && DD.toA >= kD.range.toA)) && (aD = kD.range.addToSet(aD.slice())), !(2 & this.tile.flags && 0 == aD.length) && (this.updateInner(aD, kD), DD.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(DD, ED) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: aD
        } = this.view;
        aD.ignore((() => {
          if (ED || DD.length) {
            let aD = this.tile,
              cD = new Ha(this.view, aD, this.blockWrappers, this.AE, this.dynamicDecorationMap);
            ED && ya.get(ED.text) && cD.cache.reused.set(ya.get(ED.text), 2), this.tile = cD.run(DD, ED), Xa(aD, cD.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let cD = AD.chrome || AD.ios ? {
            node: aD.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(cD), !cD || !cD.written && aD.selectionRange.focusNode == cD.node && this.tile.dom.contains(cD.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let cD = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let mD of this.tile.children) mD.isWidget() && mD.widget instanceof ia && cD.push(mD.dom);
        aD.updateGaps(cD)
      }
      updateEditContextFormatting(DD) {
        this.editContextFormatting = this.editContextFormatting.map(DD.changes);
        for (let ED of DD.transactions)
          for (let DD of ED.effects) DD.is(lE) && (this.editContextFormatting = DD.value)
      }
      updateSelection() {
        let DD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: ED
        } = this.tile, aD = this.view.root.activeElement, cD = aD == ED, mD = !cD && !(this.view.state.facet(YE) || ED.tabIndex > -1) && iD(ED, this.view.observer.selectionRange) && !(aD && ED.contains(aD));
        if (!(cD || DD || mD)) return;
        let kD = this.forceSelection;
        this.forceSelection = !1;
        let TD, vD, nD = this.view.state.selection.main;
        if (nD.empty ? vD = TD = this.inlineDOMNearPos(nD.anchor, nD.assoc || 1) : (vD = this.inlineDOMNearPos(nD.head, nD.head == nD.from ? 1 : -1), TD = this.inlineDOMNearPos(nD.anchor, nD.anchor == nD.from ? 1 : -1)), AD.gecko && nD.empty && !this.hasComposition && (1 == (sD = TD).node.nodeType && sD.node.firstChild && (0 == sD.offset || "false" == sD.node.childNodes[sD.offset - 1].contentEditable) && (sD.offset == sD.node.childNodes.length || "false" == sD.node.childNodes[sD.offset].contentEditable))) {
          let DD = document.createTextNode("");
          this.view.observer.ignore((() => TD.node.insertBefore(DD, TD.node.childNodes[TD.offset] || null))), TD = vD = new nE(DD, 0), kD = !0
        }
        var sD;
        let ID = this.view.observer.selectionRange;
        !kD && ID.focusNode && (fD(TD.node, TD.offset, ID.anchorNode, ID.anchorOffset) && fD(vD.node, vD.offset, ID.focusNode, ID.focusOffset) || this.suppressWidgetCursorChange(ID, nD)) || (this.view.observer.ignore((() => {
          AD.android && AD.chrome && ED.contains(ID.focusNode) && function(DD, ED) {
            for (let aD = DD; aD && aD != ED; aD = aD.assignedSlot || aD.parentNode)
              if (1 == aD.nodeType && "false" == aD.contentEditable) return !0;
            return !1
          }(ID.focusNode, ED) && (ED.blur(), ED.focus({
            preventScroll: !0
          }));
          let DD = LD(this.view.root);
          if (DD)
            if (nD.empty) {
              if (AD.gecko) {
                let DD = (cD = TD.node, kD = TD.offset, 1 != cD.nodeType ? 0 : (kD && "false" == cD.childNodes[kD - 1].contentEditable ? 1 : 0) | (kD < cD.childNodes.length && "false" == cD.childNodes[kD].contentEditable ? 2 : 0));
                if (DD && 3 != DD) {
                  let ED = (1 == DD ? TE : vE)(TD.node, TD.offset);
                  ED && (TD = new nE(ED.node, ED.offset))
                }
              }
              DD.collapse(TD.node, TD.offset), null != nD.bidiLevel && void 0 !== DD.caretBidiLevel && (DD.caretBidiLevel = nD.bidiLevel)
            } else if (DD.extend) {
            DD.collapse(TD.node, TD.offset);
            try {
              DD.extend(vD.node, vD.offset)
            } catch (sD) {}
          } else {
            let ED = document.createRange();
            nD.anchor > nD.head && ([TD, vD] = [vD, TD]), ED.setEnd(vD.node, vD.offset), ED.setStart(TD.node, TD.offset), DD.removeAllRanges(), DD.addRange(ED)
          } else;
          var cD, kD;
          mD && this.view.root.activeElement == ED && (ED.blur(), aD && aD.focus())
        })), this.view.observer.setSelectionRange(TD, vD)), this.impreciseAnchor = TD.precise ? null : new nE(ID.anchorNode, ID.anchorOffset), this.impreciseHead = vD.precise ? null : new nE(ID.focusNode, ID.focusOffset)
      }
      suppressWidgetCursorChange(DD, ED) {
        return this.hasComposition && ED.empty && fD(DD.focusNode, DD.focusOffset, DD.anchorNode, DD.anchorOffset) && this.posFromDOM(DD.focusNode, DD.focusOffset) == ED.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: DD
        } = this, ED = DD.state.selection.main, aD = LD(DD.root), {
          anchorNode: cD,
          anchorOffset: mD
        } = DD.observer.selectionRange;
        if (!aD || !ED.empty || !ED.assoc || !aD.modify) return;
        let kD = this.lineAt(ED.head, ED.assoc);
        if (!kD) return;
        let TD = kD.posAtStart;
        if (ED.head == TD || ED.head == TD + kD.length) return;
        let vD = this.coordsAt(ED.head, -1),
          nD = this.coordsAt(ED.head, 1);
        if (!vD || !nD || vD.bottom > nD.top) return;
        let sD = this.domAtPos(ED.head + ED.assoc, ED.assoc);
        aD.collapse(sD.node, sD.offset), aD.modify("move", ED.assoc < 0 ? "forward" : "backward", "lineboundary"), DD.observer.readSelectionRange();
        let ID = DD.observer.selectionRange;
        DD.docView.posFromDOM(ID.anchorNode, ID.anchorOffset) != ED.from && aD.collapse(cD, mD)
      }
      posFromDOM(DD, ED) {
        let aD = this.tile.nearest(DD);
        if (!aD) return 2 & this.tile.dom.compareDocumentPosition(DD) ? 0 : this.view.state.doc.length;
        let cD = aD.posAtStart;
        if (!aD.isComposite()) return aD.isText() ? DD == aD.dom ? cD + ED : cD + (ED ? aD.length : 0) : cD;
        {
          let mD;
          if (DD == aD.dom) mD = aD.dom.childNodes[ED];
          else {
            let cD = 0 == UD(DD) ? 0 : 0 == ED ? -1 : 1;
            for (;;) {
              let ED = DD.parentNode;
              if (ED == aD.dom) break;
              0 == cD && ED.firstChild != ED.lastChild && (cD = DD == ED.firstChild ? -1 : 1), DD = ED
            }
            mD = cD < 0 ? DD : DD.nextSibling
          }
          if (mD == aD.dom.firstChild) return cD;
          for (; mD && !ya.get(mD);) mD = mD.nextSibling;
          if (!mD) return cD + aD.length;
          for (let DD = 0, ED = cD;; DD++) {
            let cD = aD.children[DD];
            if (cD.dom == mD) return ED;
            ED += cD.length + cD.breakAfter
          }
        }
      }
      domAtPos(DD, ED) {
        let {
          tile: aD,
          offset: cD
        } = this.tile.resolveBlock(DD, ED);
        return aD.isWidget() ? aD.domPosFor(DD, ED) : aD.domIn(cD, ED)
      }
      inlineDOMNearPos(DD, ED) {
        let aD, cD, mD = -1,
          kD = !1,
          TD = -1,
          vD = !1;
        return this.tile.blockTiles(((ED, nD) => {
          if (ED.isWidget()) {
            if (32 & ED.flags && nD >= DD) return !0;
            16 & ED.flags && (kD = !0)
          } else {
            let sD = nD + ED.length;
            if (nD <= DD && (aD = ED, mD = DD - nD, kD = sD < DD), sD >= DD && !cD && (cD = ED, TD = DD - nD, vD = nD > DD), nD > DD && cD) return !0
          }
        })), aD || cD ? (kD && cD ? aD = null : vD && aD && (cD = null), aD && ED < 0 || !cD ? aD.domIn(mD, ED) : cD.domIn(TD, ED)) : this.domAtPos(DD, ED)
      }
      coordsAt(DD, ED) {
        let {
          tile: aD,
          offset: cD
        } = this.tile.resolveBlock(DD, ED);
        return aD.isWidget() ? aD.widget instanceof ia ? null : aD.coordsInWidget(cD, ED, !0) : aD.coordsIn(cD, ED)
      }
      lineAt(DD, ED) {
        let {
          tile: aD
        } = this.tile.resolveBlock(DD, ED);
        return aD.isLine() ? aD : null
      }
      coordsForChar(DD) {
        let {
          tile: ED,
          offset: aD
        } = this.tile.resolveBlock(DD, 1);
        if (!ED.isLine()) return null;
        return function DD(ED, aD) {
          if (ED.isComposite())
            for (let cD of ED.children) {
              if (cD.length >= aD) {
                let ED = DD(cD, aD);
                if (ED) return ED
              }
              if ((aD -= cD.length) < 0) break
            } else if (ED.isText() && aD < ED.length) {
              let DD = (0, cD.Y)(ED.text, aD);
              if (DD == aD) return null;
              let mD = cE(ED.dom, aD, DD).getClientRects();
              for (let ED = 0; ED < mD.length; ED++) {
                let DD = mD[ED];
                if (ED == mD.length - 1 || DD.top < DD.bottom && DD.left < DD.right) return DD
              }
            } return null
        }(ED, aD)
      }
      measureVisibleLineHeights(DD) {
        let ED = [],
          {
            from: aD,
            to: cD
          } = DD,
          mD = this.view.contentDOM.clientWidth,
          kD = mD > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          TD = -1,
          vD = this.view.textDirection == sE.LTR,
          nD = 0,
          sD = (DD, ID, uD) => {
            for (let yD = 0; yD < DD.children.length && !(ID > cD); yD++) {
              let cD = DD.children[yD],
                SD = ID + cD.length,
                CD = cD.dom.getBoundingClientRect(),
                {
                  height: FD
                } = CD;
              if (uD && !yD && (nD += CD.top - uD.top), cD instanceof ja) SD > aD && sD(cD, ID, CD);
              else if (ID >= aD && (nD > 0 && ED.push(-nD), ED.push(FD + nD), nD = 0, kD)) {
                let DD = cD.dom.lastChild,
                  ED = DD ? zD(DD) : [];
                if (ED.length) {
                  let DD = ED[ED.length - 1],
                    aD = vD ? DD.right - CD.left : CD.right - DD.left;
                  aD > TD && (TD = aD, this.minWidth = mD, this.minWidthFrom = ID, this.minWidthTo = SD)
                }
              }
              uD && yD == DD.children.length - 1 && (nD += uD.bottom - CD.bottom), ID = SD + cD.breakAfter
            }
          };
        return sD(this.tile, 0, null), ED
      }
      textDirectionAt(DD) {
        let {
          tile: ED
        } = this.tile.resolveBlock(DD, 1);
        return "rtl" == getComputedStyle(ED.dom).direction ? sE.RTL : sE.LTR
      }
      measureTextSize() {
        let DD = this.tile.blockTiles((DD => {
          if (DD.isLine() && DD.children.length && DD.length <= 20) {
            let ED, aD = 0;
            for (let cD of DD.children) {
              if (!cD.isText() || /[^ -~]/.test(cD.text)) return;
              let DD = zD(cD.dom);
              if (1 != DD.length) return;
              aD += DD[0].width, ED = DD[0].height
            }
            if (aD) return {
              lineHeight: DD.dom.getBoundingClientRect().height,
              charWidth: aD / DD.length,
              textHeight: ED
            }
          }
        }));
        if (DD) return DD;
        let ED, aD, cD, mD = document.createElement("div");
        return mD.className = "cm-line", mD.style.width = "99999px", mD.style.position = "absolute", mD.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(mD);
          let DD = zD(mD.firstChild)[0];
          ED = mD.getBoundingClientRect().height, aD = DD && DD.width ? DD.width / 27 : 7, cD = DD && DD.height ? DD.height : ED, mD.remove()
        })), {
          lineHeight: ED,
          charWidth: aD,
          textHeight: cD
        }
      }
      computeBlockGapDeco() {
        let DD = [],
          ED = this.view.viewState;
        for (let aD = 0, cD = 0;; cD++) {
          let mD = cD == ED.viewports.length ? null : ED.viewports[cD],
            kD = mD ? mD.from - 1 : this.view.state.doc.length;
          if (kD > aD) {
            let cD = (ED.lineBlockAt(kD).bottom - ED.lineBlockAt(aD).top) / this.view.scaleY;
            DD.push(rD.replace({
              widget: new ia(cD),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(aD, kD))
          }
          if (!mD) break;
          aD = mD.to + 1
        }
        return rD.set(DD)
      }
      updateDeco() {
        let DD = 1,
          ED = this.view.state.facet(Da).map((ED => (this.dynamicDecorationMap[DD++] = "function" == typeof ED) ? ED(this.view) : ED)),
          aD = !1,
          mD = this.view.state.facet(aa).map(((DD, ED) => {
            let cD = "function" == typeof DD;
            return cD && (aD = !0), cD ? DD(this.view) : DD
          }));
        for (mD.length && (this.dynamicDecorationMap[DD++] = aD, ED.push(cD.z.join(mD))), this.AE = [this.editContextFormatting, ...ED, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; DD < this.AE.length;) this.dynamicDecorationMap[DD++] = !1;
        this.blockWrappers = this.view.state.facet(Ea).map((DD => "function" == typeof DD ? DD(this.view) : DD))
      }
      scrollIntoView(DD) {
        var ED;
        if (DD.isSnapshot) {
          let ED = this.view.viewState.lineBlockAt(DD.range.head);
          return this.view.scrollDOM.scrollTop = ED.top - DD.yMargin, void(this.view.scrollDOM.scrollLeft = DD.xMargin)
        }
        for (let ID of this.view.state.facet(iE)) try {
          if (ID(this.view, DD.range, DD)) return !0
        } catch (sD) {
          hE(this.view.state, sD, "scroll handler")
        }
        let aD, {
            range: cD
          } = DD,
          mD = this.coordsAt(cD.head, null !== (ED = cD.assoc) && void 0 !== ED ? ED : cD.empty ? 0 : cD.head > cD.anchor ? -1 : 1);
        if (!mD) return;
        !cD.empty && (aD = this.coordsAt(cD.anchor, cD.anchor > cD.head ? -1 : 1)) && (mD = {
          left: Math.min(mD.left, aD.left),
          top: Math.min(mD.top, aD.top),
          right: Math.max(mD.right, aD.right),
          bottom: Math.max(mD.bottom, aD.bottom)
        });
        let kD = va(this.view),
          TD = {
            left: mD.left - kD.left,
            top: mD.top - kD.top,
            right: mD.right + kD.right,
            bottom: mD.bottom + kD.bottom
          },
          {
            offsetWidth: vD,
            offsetHeight: nD
          } = this.view.scrollDOM;
        if (function(DD, ED, aD, cD, mD, kD, TD, vD) {
            let nD = DD.ownerDocument,
              sD = nD.defaultView || window;
            for (let ID = DD, uD = !1; ID && !uD;)
              if (1 == ID.nodeType) {
                let DD, yD = ID == nD.body,
                  SD = 1,
                  CD = 1;
                if (yD) DD = gD(sD);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(ID).position) && (uD = !0), ID.scrollHeight <= ID.clientHeight && ID.scrollWidth <= ID.clientWidth) {
                    ID = ID.assignedSlot || ID.parentNode;
                    continue
                  }
                  let ED = ID.getBoundingClientRect();
                  ({
                    scaleX: SD,
                    scaleY: CD
                  } = ZD(ID, ED)), DD = {
                    left: ED.left,
                    right: ED.left + ID.clientWidth * SD,
                    top: ED.top,
                    bottom: ED.top + ID.clientHeight * CD
                  }
                }
                let FD = 0,
                  jD = 0;
                if ("nearest" == mD) ED.top < DD.top + TD ? (jD = ED.top - (DD.top + TD), aD > 0 && ED.bottom > DD.bottom + jD && (jD = ED.bottom - DD.bottom + TD)) : ED.bottom > DD.bottom - TD && (jD = ED.bottom - DD.bottom + TD, aD < 0 && ED.top - jD < DD.top && (jD = ED.top - (DD.top + TD)));
                else {
                  let cD = ED.bottom - ED.top,
                    kD = DD.bottom - DD.top;
                  jD = ("center" == mD && cD <= kD ? ED.top + cD / 2 - kD / 2 : "start" == mD || "center" == mD && aD < 0 ? ED.top - TD : ED.bottom - kD + TD) - DD.top
                }
                if ("nearest" == cD ? ED.left < DD.left + kD ? (FD = ED.left - (DD.left + kD), aD > 0 && ED.right > DD.right + FD && (FD = ED.right - DD.right + kD)) : ED.right > DD.right - kD && (FD = ED.right - DD.right + kD, aD < 0 && ED.left < DD.left + FD && (FD = ED.left - (DD.left + kD))) : FD = ("center" == cD ? ED.left + (ED.right - ED.left) / 2 - (DD.right - DD.left) / 2 : "start" == cD == vD ? ED.left - kD : ED.right - (DD.right - DD.left) + kD) - DD.left, FD || jD)
                  if (yD) sD.scrollBy(FD, jD);
                  else {
                    let DD = 0,
                      aD = 0;
                    if (jD) {
                      let DD = ID.scrollTop;
                      ID.scrollTop += jD / CD, aD = (ID.scrollTop - DD) * CD
                    }
                    if (FD) {
                      let ED = ID.scrollLeft;
                      ID.scrollLeft += FD / SD, DD = (ID.scrollLeft - ED) * SD
                    }
                    ED = {
                      left: ED.left - DD,
                      top: ED.top - aD,
                      right: ED.right - DD,
                      bottom: ED.bottom - aD
                    }, DD && Math.abs(DD - FD) < 1 && (cD = "nearest"), aD && Math.abs(aD - jD) < 1 && (mD = "nearest")
                  } if (yD) break;
                (ED.top < DD.top || ED.bottom > DD.bottom || ED.left < DD.left || ED.right > DD.right) && (ED = {
                  left: Math.max(ED.left, DD.left),
                  right: Math.min(ED.right, DD.right),
                  top: Math.max(ED.top, DD.top),
                  bottom: Math.min(ED.bottom, DD.bottom)
                }), ID = ID.assignedSlot || ID.parentNode
              } else {
                if (11 != ID.nodeType) break;
                ID = ID.host
              }
          }(this.view.scrollDOM, TD, cD.head < cD.anchor ? -1 : 1, DD.x, DD.y, Math.max(Math.min(DD.xMargin, vD), -vD), Math.max(Math.min(DD.yMargin, nD), -nD), this.view.textDirection == sE.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (mD.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || mD.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let DD = this.view.docView.lineAt(cD.head, 1);
          DD && DD.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(DD) {
        let ED = DD => DD.isWidget() || DD.children.some(ED);
        return ED(this.tile.resolveBlock(DD, 1).tile)
      }
      destroy() {
        Xa(this.tile)
      }
    }

    function Xa(DD, ED) {
      let aD = null === ED || void 0 === ED ? void 0 : ED.get(DD);
      if (1 != aD) {
        null == aD && DD.destroy();
        for (let aD of DD.children) Xa(aD, ED)
      }
    }

    function oa(DD, ED) {
      let aD = DD.observer.selectionRange;
      if (!aD.focusNode) return null;
      let cD = TE(aD.focusNode, aD.focusOffset),
        mD = vE(aD.focusNode, aD.focusOffset),
        kD = cD || mD;
      if (mD && cD && mD.node != cD.node) {
        let ED = ya.get(mD.node);
        if (!ED || ED.isText() && ED.text != mD.node.nodeValue) kD = mD;
        else if (DD.docView.lastCompositionAfterCursor) {
          let DD = ya.get(cD.node);
          !DD || DD.isText() && DD.text != cD.node.nodeValue || (kD = mD)
        }
      }
      if (DD.docView.lastCompositionAfterCursor = kD != cD, !kD) return null;
      let TD = ED - kD.offset;
      return {
        from: TD,
        to: TD + kD.node.nodeValue.length,
        node: kD.node
      }
    }
    let La = class {
      constructor() {
        this.changes = []
      }
      compareRange(DD, ED) {
        XD(DD, ED, this.changes)
      }
      comparePoint(DD, ED) {
        XD(DD, ED, this.changes)
      }
      boundChange(DD) {
        XD(DD, DD, this.changes)
      }
    };
    class xa {
      constructor() {
        this.changes = []
      }
      compareRange(DD, ED) {
        XD(DD, ED, this.changes)
      }
      comparePoint() {}
      boundChange(DD) {
        XD(DD, DD, this.changes)
      }
    }
    class ia extends HD {
      constructor(DD) {
        super(), this.height = DD
      }
      toDOM() {
        let DD = document.createElement("div");
        return DD.className = "cm-gap", this.updateDOM(DD), DD
      }
      eq(DD) {
        return DD.height == this.height
      }
      updateDOM(DD) {
        return DD.style.height = this.height + "px", !0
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

    function za(DD, ED, aD) {
      let cD = DD.lineBlockAt(ED);
      if (Array.isArray(cD.type)) {
        let DD;
        for (let mD of cD.type) {
          if (mD.from > ED) break;
          if (!(mD.to < ED)) {
            if (mD.from < ED && mD.to > ED) return mD;
            DD && (mD.type != QD.Text || DD.type == mD.type && !(aD < 0 ? mD.from < ED : mD.to > ED)) || (DD = mD)
          }
        }
        return DD || cD
      }
      return cD
    }

    function fa(DD, ED, aD, cD) {
      let mD = DD.state.doc.lineAt(ED.head),
        kD = DD.bidiSpans(mD),
        TD = DD.textDirectionAt(mD.from);
      for (let vD = ED, nD = null;;) {
        let ED = tE(mD, kD, TD, vD, aD),
          sD = GE;
        if (!ED) {
          if (mD.number == (aD ? DD.state.doc.lines : 1)) return vD;
          sD = "\n", mD = DD.state.doc.line(mD.number + (aD ? 1 : -1)), kD = DD.bidiSpans(mD), ED = DD.visualLineSide(mD, !aD)
        }
        if (nD) {
          if (!nD(sD)) return vD
        } else {
          if (!cD) return ED;
          nD = cD(sD)
        }
        vD = ED
      }
    }

    function la(DD, ED, aD) {
      for (;;) {
        let cD = 0;
        for (let mD of DD) mD.between(ED - 1, ED + 1, ((DD, mD, kD) => {
          if (ED > DD && ED < mD) {
            let kD = cD || aD || (ED - DD < mD - ED ? -1 : 1);
            ED = kD < 0 ? DD : mD, cD = kD
          }
        }));
        if (!cD) return ED
      }
    }

    function ha(DD, ED) {
      let aD = null;
      for (let mD = 0; mD < ED.zy.length; mD++) {
        let kD = ED.zy[mD],
          TD = null;
        if (kD.empty) {
          let ED = la(DD, kD.from, 0);
          ED != kD.from && (TD = cD.n.cursor(ED, -1))
        } else {
          let ED = la(DD, kD.from, -1),
            aD = la(DD, kD.to, 1);
          ED == kD.from && aD == kD.to || (TD = cD.n.range(kD.from == kD.anchor ? ED : aD, kD.from == kD.head ? ED : aD))
        }
        TD && (aD || (aD = ED.zy.slice()), aD[mD] = TD)
      }
      return aD ? cD.n.create(aD, ED.mainIndex) : ED
    }

    function Ya(DD, ED, aD) {
      let mD = la(DD.state.facet(ca).map((ED => ED(DD))), aD.from, ED.head > aD.from ? -1 : 1);
      return mD == aD.from ? aD : cD.n.cursor(mD, mD < aD.from ? 1 : -1)
    }
    class Ua {
      constructor(DD, ED) {
        this.pos = DD, this.assoc = ED
      }
    }

    function pa(DD, ED, aD, mD) {
      let kD, TD = DD.contentDOM.getBoundingClientRect(),
        vD = TD.top + DD.viewState.paddingTop,
        {
          x: nD,
          y: sD
        } = ED,
        ID = sD - vD;
      for (;;) {
        if (ID < 0) return new Ua(0, 1);
        if (ID > DD.viewState.docHeight) return new Ua(DD.state.doc.length, -1);
        if (kD = DD.elementAtHeight(ID), null == mD) break;
        if (kD.type == QD.Text) {
          if (mD < 0 ? kD.to < DD.viewport.from : kD.from > DD.viewport.to) break;
          let ED = DD.docView.coordsAt(mD < 0 ? kD.from : kD.to, mD > 0 ? -1 : 1);
          if (ED && (mD < 0 ? ED.top <= ID + vD : ED.bottom >= ID + vD)) break
        }
        let ED = DD.viewState.heightOracle.textHeight / 2;
        ID = mD > 0 ? kD.bottom + ED : kD.top - ED
      }
      if (DD.viewport.from >= kD.to || DD.viewport.to <= kD.from) {
        if (aD) return null;
        if (kD.type == QD.Text) {
          let ED = function(DD, ED, aD, mD, kD) {
            let TD = Math.round((mD - ED.left) * DD.defaultCharacterWidth);
            if (DD.lineWrapping && aD.height > 1.5 * DD.defaultLineHeight) {
              let ED = DD.viewState.heightOracle.textHeight;
              TD += Math.floor((kD - aD.top - .5 * (DD.defaultLineHeight - ED)) / ED) * DD.viewState.heightOracle.lineLength
            }
            let vD = DD.state.sliceDoc(aD.from, aD.to);
            return aD.from + (0, cD._)(vD, TD, DD.state.tabSize)
          }(DD, TD, kD, nD, sD);
          return new Ua(ED, ED == kD.from ? 1 : -1)
        }
      }
      if (kD.type != QD.Text) return ID < (kD.top + kD.bottom) / 2 ? new Ua(kD.from, 1) : new Ua(kD.to, -1);
      let uD = DD.docView.lineAt(kD.from, 2);
      return uD && uD.length == kD.length || (uD = DD.docView.lineAt(kD.from, -2)), new ga(DD, nD, sD, DD.textDirectionAt(kD.from)).scanTile(uD, kD.from)
    }
    class ga {
      constructor(DD, ED, aD, cD) {
        this.view = DD, this.x = ED, this.y = aD, this.baseDir = cD, this.line = null, this.spans = null
      }
      bidiSpansAt(DD) {
        return (!this.line || this.line.from > DD || this.line.to < DD) && (this.line = this.view.state.doc.lineAt(DD), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(DD, ED) {
        let {
          line: aD,
          spans: cD
        } = this.bidiSpansAt(DD);
        return cD[bE.find(cD, DD - aD.from, -1, ED)].level == this.baseDir
      }
      dirAt(DD, ED) {
        let {
          line: aD,
          spans: cD
        } = this.bidiSpansAt(DD);
        return cD[bE.find(cD, DD - aD.from, -1, ED)].dir
      }
      bidiIn(DD, ED) {
        let {
          spans: aD,
          line: cD
        } = this.bidiSpansAt(DD);
        return aD.length > 1 || aD.length && (aD[0].level != this.baseDir || aD[0].to + cD.from < ED)
      }
      scan(DD, ED) {
        let aD, cD, mD, kD = 0,
          TD = DD.length - 1,
          vD = new Set,
          nD = this.bidiIn(DD[0], DD[TD]),
          sD = -1,
          ID = 1e9;
        DD: for (; kD < TD;) {
          let uD = TD - kD,
            yD = kD + TD >> 1;
          ED: if (vD.has(yD)) {
            let DD = kD + Math.floor(Math.random() * uD);
            for (let ED = 0; ED < uD; ED++) {
              if (!vD.has(DD)) {
                yD = DD;
                break ED
              }
              DD++, DD == TD && (DD = kD)
            }
            break DD
          } vD.add(yD);
          let SD = ED(yD);
          if (SD)
            for (let ED = 0; ED < SD.length; ED++) {
              let vD = SD[ED],
                uD = 0;
              if (!(0 == vD.width && SD.length > 1)) {
                if (vD.bottom < this.y)(!aD || aD.bottom < vD.bottom) && (aD = vD), uD = 1;
                else if (vD.top > this.y)(!cD || cD.top > vD.top) && (cD = vD), uD = -1;
                else {
                  let DD = vD.left > this.x ? this.x - vD.left : vD.right < this.x ? this.x - vD.right : 0,
                    ED = Math.abs(DD);
                  ED < ID && (sD = yD, ID = ED, mD = vD), DD && (uD = DD < 0 == (this.baseDir == sE.LTR) ? -1 : 1)
                } - 1 != uD || nD && !this.baseDirAt(DD[yD], 1) ? 1 != uD || nD && !this.baseDirAt(DD[yD + 1], -1) || (kD = yD + 1) : TD = yD
              }
            }
        }
        if (!mD) {
          let mD = aD && (!cD || this.y - aD.bottom < cD.top - this.y) ? aD : cD;
          return this.y = (mD.top + mD.bottom) / 2, this.scan(DD, ED)
        }
        if (ID) {
          if (aD && aD.bottom > mD.top) return this.y = aD.bottom - 1, this.scan(DD, ED);
          if (cD && cD.top < mD.bottom) return this.y = cD.top + 1, this.scan(DD, ED)
        }
        let uD = (nD ? this.dirAt(DD[sD], 1) : this.baseDir) == sE.LTR;
        return {
          i: sD,
          after: this.x > (mD.left + mD.right) / 2 == uD
        }
      }
      scanText(DD, ED) {
        let aD = [];
        for (let kD = 0; kD < DD.length; kD = (0, cD.Y)(DD.text, kD)) aD.push(ED + kD);
        aD.push(ED + DD.length);
        let mD = this.scan(aD, (cD => {
          let mD = aD[cD] - ED,
            kD = aD[cD + 1] - ED;
          return cE(DD.dom, mD, kD).getClientRects()
        }));
        return mD.after ? new Ua(aD[mD.i + 1], -1) : new Ua(aD[mD.i], 1)
      }
      scanTile(DD, ED) {
        if (!DD.length) return new Ua(ED, 1);
        if (1 == DD.children.length) {
          let aD = DD.children[0];
          if (aD.isText()) return this.scanText(aD, ED);
          if (aD.isComposite()) return this.scanTile(aD, ED)
        }
        let aD = [ED];
        for (let TD = 0, vD = ED; TD < DD.children.length; TD++) aD.push(vD += DD.children[TD].length);
        let cD = this.scan(aD, (ED => {
            let aD = DD.children[ED];
            return 48 & aD.flags ? null : (1 == aD.dom.nodeType ? aD.dom : cE(aD.dom, 0, aD.length)).getClientRects()
          })),
          mD = DD.children[cD.i],
          kD = aD[cD.i];
        return mD.isText() ? this.scanText(mD, kD) : mD.isComposite() ? this.scanTile(mD, kD) : cD.after ? new Ua(aD[cD.i + 1], -1) : new Ua(kD, 1)
      }
    }
    const Za = "\uffff";
    class Oa {
      constructor(DD, ED) {
        this.points = DD, this.view = ED, this.text = "", this.lineSeparator = ED.state.facet(cD.o.lineSeparator)
      }
      append(DD) {
        this.text += DD
      }
      lineBreak() {
        this.text += Za
      }
      readRange(DD, ED) {
        if (!DD) return this;
        let aD = DD.parentNode;
        for (let cD = DD;;) {
          this.findPointBefore(aD, cD);
          let DD = this.text.length;
          this.readNode(cD);
          let mD = ya.get(cD),
            kD = cD.nextSibling;
          if (kD == ED) {
            (null === mD || void 0 === mD ? void 0 : mD.breakAfter) && !kD && aD != this.view.contentDOM && this.lineBreak();
            break
          }
          let TD = ya.get(kD);
          (mD && TD ? mD.breakAfter : (mD ? mD.breakAfter : hD(cD)) || hD(kD) && ("BR" != cD.nodeName || (null === mD || void 0 === mD ? void 0 : mD.isWidget())) && this.text.length > DD) && !Dc(kD, ED) && this.lineBreak(), cD = kD
        }
        return this.findPointBefore(aD, ED), this
      }
      readTextNode(DD) {
        let ED = DD.nodeValue;
        for (let aD of this.points) aD.node == DD && (aD.pos = this.text.length + Math.min(aD.offset, ED.length));
        for (let aD = 0, cD = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let mD, kD = -1,
            TD = 1;
          if (this.lineSeparator ? (kD = ED.indexOf(this.lineSeparator, aD), TD = this.lineSeparator.length) : (mD = cD.exec(ED)) && (kD = mD.index, TD = mD[0].length), this.append(ED.slice(aD, kD < 0 ? ED.length : kD)), kD < 0) break;
          if (this.lineBreak(), TD > 1)
            for (let ED of this.points) ED.node == DD && ED.pos > this.text.length && (ED.pos -= TD - 1);
          aD = kD + TD
        }
      }
      readNode(DD) {
        let ED = ya.get(DD),
          aD = ED && ED.overrideDOMText;
        if (null != aD) {
          this.findPointInside(DD, aD.length);
          for (let DD = aD.iter(); !DD.next().done;) DD.lineBreak ? this.lineBreak() : this.append(DD.value)
        } else 3 == DD.nodeType ? this.readTextNode(DD) : "BR" == DD.nodeName ? DD.nextSibling && this.lineBreak() : 1 == DD.nodeType && this.readRange(DD.firstChild, null)
      }
      findPointBefore(DD, ED) {
        for (let aD of this.points) aD.node == DD && DD.childNodes[aD.offset] == ED && (aD.pos = this.text.length)
      }
      findPointInside(DD, ED) {
        for (let aD of this.points)(3 == DD.nodeType ? aD.node == DD : DD.contains(aD.node)) && (aD.pos = this.text.length + (da(DD, aD.node, aD.offset) ? ED : 0))
      }
    }

    function da(DD, ED, aD) {
      for (;;) {
        if (!ED || aD < UD(ED)) return !1;
        if (ED == DD) return !0;
        aD = lD(ED) + 1, ED = ED.parentNode
      }
    }

    function Dc(DD, ED) {
      let aD;
      for (; DD != ED && DD; DD = DD.nextSibling) {
        let ED = ya.get(DD);
        if (!(null === ED || void 0 === ED ? void 0 : ED.isWidget())) return !1;
        ED && (aD || (aD = [])).push(ED)
      }
      if (aD)
        for (let cD of aD) {
          let DD = cD.overrideDOMText;
          if (null === DD || void 0 === DD ? void 0 : DD.length) return !1
        }
      return !0
    }
    class Ec {
      constructor(DD, ED) {
        this.node = DD, this.offset = ED, this.pos = -1
      }
    }
    class ac {
      constructor(DD, ED, aD, mD) {
        this.typeOver = mD, this.bounds = null, this.text = "", this.domChanged = ED > -1;
        let {
          impreciseHead: kD,
          impreciseAnchor: TD
        } = DD.docView, vD = DD.state.selection;
        if (DD.state.readOnly && ED > -1) this.newSel = null;
        else if (ED > -1 && (this.bounds = cc(DD.docView.tile, ED, aD, 0))) {
          let ED = kD || TD ? [] : function(DD) {
              let ED = [];
              if (DD.root.activeElement != DD.contentDOM) return ED;
              let {
                anchorNode: aD,
                anchorOffset: cD,
                focusNode: mD,
                focusOffset: kD
              } = DD.observer.selectionRange;
              aD && (ED.push(new Ec(aD, cD)), mD == aD && kD == cD || ED.push(new Ec(mD, kD)));
              return ED
            }(DD),
            aD = new Oa(ED, DD);
          aD.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = aD.text, this.newSel = function(DD, ED) {
            if (0 == DD.length) return null;
            let aD = DD[0].pos,
              mD = 2 == DD.length ? DD[1].pos : aD;
            return aD > -1 && mD > -1 ? cD.n.single(aD + ED, mD + ED) : null
          }(ED, this.bounds.from)
        } else {
          let ED = DD.observer.selectionRange,
            aD = kD && kD.node == ED.focusNode && kD.offset == ED.focusOffset || !xD(DD.contentDOM, ED.focusNode) ? vD.main.head : DD.docView.posFromDOM(ED.focusNode, ED.focusOffset),
            mD = TD && TD.node == ED.anchorNode && TD.offset == ED.anchorOffset || !xD(DD.contentDOM, ED.anchorNode) ? vD.main.anchor : DD.docView.posFromDOM(ED.anchorNode, ED.anchorOffset),
            nD = DD.viewport;
          if ((AD.ios || AD.chrome) && vD.main.empty && aD != mD && (nD.from > 0 || nD.to < DD.state.doc.length)) {
            let ED = Math.min(aD, mD),
              cD = Math.max(aD, mD),
              kD = nD.from - ED,
              TD = nD.to - cD;
            0 != kD && 1 != kD && 0 != ED || 0 != TD && -1 != TD && cD != DD.state.doc.length || (aD = 0, mD = DD.state.doc.length)
          }
          if (DD.inputState.composing > -1 && vD.zy.length > 1) this.newSel = vD.replaceRange(cD.n.range(mD, aD));
          else if (DD.lineWrapping && mD == aD && (!vD.main.empty || vD.main.head != aD) && DD.inputState.lastTouchTime > Date.now() - 100) {
            let ED = DD.coordsAtPos(aD, -1),
              mD = 0;
            ED && (mD = DD.inputState.lastTouchY <= ED.bottom ? -1 : 1), this.newSel = cD.n.create([cD.n.cursor(aD, mD)])
          } else this.newSel = cD.n.single(mD, aD)
        }
      }
    }

    function cc(DD, ED, aD, cD) {
      if (DD.isComposite()) {
        let mD = -1,
          kD = -1,
          TD = -1,
          vD = -1;
        for (let nD = 0, sD = cD, ID = cD; nD < DD.children.length; nD++) {
          let cD = DD.children[nD],
            uD = sD + cD.length;
          if (sD < ED && uD > aD) return cc(cD, ED, aD, sD);
          if (uD >= ED && -1 == mD && (mD = nD, kD = sD), sD > aD && cD.dom.parentNode == DD.dom) {
            TD = nD, vD = ID;
            break
          }
          ID = uD, sD = uD + cD.breakAfter
        }
        return {
          from: kD,
          to: vD < 0 ? cD + DD.length : vD,
          startDOM: (mD ? DD.children[mD - 1].dom.nextSibling : null) || DD.dom.firstChild,
          endDOM: TD < DD.children.length && TD >= 0 ? DD.children[TD].dom : null
        }
      }
      return DD.isText() ? {
        from: cD,
        to: cD + DD.length,
        startDOM: DD.dom,
        endDOM: DD.dom.nextSibling
      } : null
    }

    function mc(DD, ED) {
      let aD, {
          newSel: mD
        } = ED,
        {
          state: kD
        } = DD,
        TD = kD.selection.main,
        vD = DD.inputState.lastKeyTime > Date.now() - 100 ? DD.inputState.lastKeyCode : -1;
      if (ED.bounds) {
        let {
          from: DD,
          to: mD
        } = ED.bounds, nD = TD.from, sD = null;
        (8 === vD || AD.android && ED.text.length < mD - DD) && (nD = TD.to, sD = "end");
        let ID, uD, yD = kD.doc.sliceString(DD, mD, Za);
        !TD.empty && TD.from >= DD && TD.to <= mD && (ED.typeOver || yD != ED.text) && yD.slice(0, TD.from - DD) == ED.text.slice(0, TD.from - DD) && yD.slice(TD.to - DD) == ED.text.slice(ID = ED.text.length - (yD.length - (TD.to - DD))) ? aD = {
          from: TD.from,
          to: TD.to,
          insert: cD.H.of(ED.text.slice(TD.from - DD, ID).split(Za))
        } : (uD = Tc(yD, ED.text, nD - DD, sD)) && (AD.chrome && 13 == vD && uD.toB == uD.from + 2 && ED.text.slice(uD.from, uD.toB) == Za + Za && uD.toB--, aD = {
          from: DD + uD.from,
          to: DD + uD.toA,
          insert: cD.H.of(ED.text.slice(uD.from, uD.toB).split(Za))
        })
      } else mD && (!DD.hasFocus && kD.facet(YE) || vc(mD, TD)) && (mD = null);
      if (!aD && !mD) return !1;
      if ((AD.mac || AD.android) && aD && aD.from == aD.to && aD.from == TD.head - 1 && /^\. ?$/.test(aD.insert.toString()) && "off" == DD.contentDOM.getAttribute("autocorrect") ? (mD && 2 == aD.insert.length && (mD = cD.n.single(mD.main.anchor - 1, mD.main.head - 1)), aD = {
          from: aD.from,
          to: aD.to,
          insert: cD.H.of([aD.insert.toString().replace(".", " ")])
        }) : kD.doc.lineAt(TD.from).to < TD.to && DD.docView.lineHasWidget(TD.to) && DD.inputState.insertingTextAt > Date.now() - 50 ? aD = {
          from: TD.from,
          to: TD.to,
          insert: kD.toText(DD.inputState.insertingText)
        } : AD.chrome && aD && aD.from == aD.to && aD.from == TD.head && "\n " == aD.insert.toString() && DD.lineWrapping && (mD && (mD = cD.n.single(mD.main.anchor - 1, mD.main.head - 1)), aD = {
          from: TD.from,
          to: TD.to,
          insert: cD.H.of([" "])
        }), aD) return kc(DD, aD, mD, vD);
      if (mD && !vc(mD, TD)) {
        let ED = !1,
          aD = "select";
        return DD.inputState.lastSelectionTime > Date.now() - 50 && ("select" == DD.inputState.lastSelectionOrigin && (ED = !0), aD = DD.inputState.lastSelectionOrigin, "select.pointer" == aD && (mD = ha(kD.facet(ca).map((ED => ED(DD))), mD))), DD.dispatch({
          selection: mD,
          scrollIntoView: ED,
          userEvent: aD
        }), !0
      }
      return !1
    }

    function kc(DD, ED, aD) {
      let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (AD.ios && DD.inputState.flushIOSKey(ED)) return !0;
      let kD = DD.state.selection.main;
      if (AD.android && (ED.to == kD.to && (ED.from == kD.from || ED.from == kD.from - 1 && " " == DD.state.sliceDoc(ED.from, kD.from)) && 1 == ED.insert.length && 2 == ED.insert.lines && mE(DD.contentDOM, "Enter", 13) || (ED.from == kD.from - 1 && ED.to == kD.to && 0 == ED.insert.length || 8 == mD && ED.insert.length < ED.to - ED.from && ED.to > kD.head) && mE(DD.contentDOM, "Backspace", 8) || ED.from == kD.from && ED.to == kD.to + 1 && 0 == ED.insert.length && mE(DD.contentDOM, "Delete", 46))) return !0;
      let TD, vD = ED.insert.toString();
      DD.inputState.composing >= 0 && DD.inputState.composing++;
      let nD = () => TD || (TD = function(DD, ED, aD) {
        let mD, kD = DD.state,
          TD = kD.selection.main,
          vD = -1;
        if (ED.from == ED.to && ED.from < TD.from || ED.from > TD.to) {
          let aD = ED.from < TD.from ? -1 : 1,
            cD = aD < 0 ? TD.from : TD.to,
            mD = la(kD.facet(ca).map((ED => ED(DD))), cD, aD);
          ED.from == mD && (vD = mD)
        }
        if (vD > -1) mD = {
          changes: ED,
          selection: cD.n.cursor(ED.from + ED.insert.length, -1)
        };
        else if (ED.from >= TD.from && ED.to <= TD.to && ED.to - ED.from >= (TD.to - TD.from) / 3 && (!aD || aD.main.empty && aD.main.from == ED.from + ED.insert.length) && DD.inputState.composing < 0) {
          let aD = TD.from < ED.from ? kD.sliceDoc(TD.from, ED.from) : "",
            cD = TD.to > ED.to ? kD.sliceDoc(ED.to, TD.to) : "";
          mD = kD.replaceSelection(DD.state.toText(aD + ED.insert.sliceString(0, void 0, DD.state.lineBreak) + cD))
        } else {
          let vD = kD.changes(ED),
            nD = aD && aD.main.to <= vD.newLength ? aD.main : void 0;
          if (kD.selection.zy.length > 1 && (DD.inputState.composing >= 0 || DD.inputState.compositionPendingChange) && ED.to <= TD.to + 10 && ED.to >= TD.to - 10) {
            let sD, ID = DD.state.sliceDoc(ED.from, ED.to),
              uD = aD && oa(DD, aD.main.head);
            if (uD) {
              let DD = ED.insert.length - (ED.to - ED.from);
              sD = {
                from: uD.from,
                to: uD.to - DD
              }
            } else sD = DD.state.doc.lineAt(TD.head);
            let yD = TD.to - ED.to;
            mD = kD.changeByRange((aD => {
              if (aD.from == TD.from && aD.to == TD.to) return {
                changes: vD,
                range: nD || aD.map(vD)
              };
              let mD = aD.to - yD,
                uD = mD - ID.length;
              if (DD.state.sliceDoc(uD, mD) != ID || mD >= sD.from && uD <= sD.to) return {
                range: aD
              };
              let SD = kD.changes({
                  from: uD,
                  to: mD,
                  insert: ED.insert
                }),
                CD = aD.to - TD.to;
              return {
                changes: SD,
                range: nD ? cD.n.range(Math.max(0, nD.anchor + CD), Math.max(0, nD.head + CD)) : aD.map(SD)
              }
            }))
          } else mD = {
            changes: vD,
            selection: nD && kD.selection.replaceRange(nD)
          }
        }
        let nD = "input.type";
        (DD.composing || DD.inputState.compositionPendingChange && DD.inputState.compositionEndedAt > Date.now() - 50) && (DD.inputState.compositionPendingChange = !1, nD += ".compose", DD.inputState.compositionFirstChange && (nD += ".start", DD.inputState.compositionFirstChange = !1));
        return kD.update(mD, {
          userEvent: nD,
          scrollIntoView: !0
        })
      }(DD, ED, aD));
      return DD.state.facet(JE).some((aD => aD(DD, ED.from, ED.to, vD, nD))) || DD.dispatch(nD()), !0
    }

    function Tc(DD, ED, aD, cD) {
      let mD = Math.min(DD.length, ED.length),
        kD = 0;
      for (; kD < mD && DD.charCodeAt(kD) == ED.charCodeAt(kD);) kD++;
      if (kD == mD && DD.length == ED.length) return null;
      let TD = DD.length,
        vD = ED.length;
      for (; TD > 0 && vD > 0 && DD.charCodeAt(TD - 1) == ED.charCodeAt(vD - 1);) TD--, vD--;
      if ("end" == cD) {
        aD -= TD + Math.max(0, kD - Math.min(TD, vD)) - kD
      }
      if (TD < kD && DD.length < ED.length) {
        kD -= aD <= kD && aD >= TD ? kD - aD : 0, vD = kD + (vD - TD), TD = kD
      } else if (vD < kD) {
        kD -= aD <= kD && aD >= vD ? kD - aD : 0, TD = kD + (TD - vD), vD = kD
      }
      return {
        from: kD,
        toA: TD,
        toB: vD
      }
    }

    function vc(DD, ED) {
      return ED.head == DD.main.head && ED.anchor == DD.main.anchor
    }
    class nc {
      setSelectionOrigin(DD) {
        this.lastSelectionOrigin = DD, this.lastSelectionTime = Date.now()
      }
      constructor(DD) {
        this.view = DD, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = DD.hasFocus, AD.safari && DD.contentDOM.addEventListener("input", (() => null)), AD.gecko && function(DD) {
          qc.has(DD) || (qc.add(DD), DD.addEventListener("copy", (() => {})), DD.addEventListener("cut", (() => {})))
        }(DD.contentDOM.ownerDocument)
      }
      handleEvent(DD) {
        (function(DD, ED) {
          if (!ED.bubbles) return !0;
          if (ED.defaultPrevented) return !1;
          for (let aD, cD = ED.target; cD != DD.contentDOM; cD = cD.parentNode)
            if (!cD || 11 == cD.nodeType || (aD = ya.get(cD)) && aD.isWidget() && !aD.isHidden && aD.widget.ignoreEvent(ED)) return !1;
          return !0
        })(this.view, DD) && !this.ignoreDuringComposition(DD) && ("keydown" == DD.type && this.keydown(DD) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(DD.type, DD))) : this.runHandlers(DD.type, DD)))
      }
      runHandlers(DD, ED) {
        let aD = this.handlers[DD];
        if (aD) {
          for (let DD of aD.observers) DD(this.view, ED);
          for (let DD of aD.handlers) {
            if (ED.defaultPrevented) break;
            if (DD(this.view, ED)) {
              ED.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(DD) {
        let ED = Ic(DD),
          aD = this.handlers,
          cD = this.view.contentDOM;
        for (let mD in ED)
          if ("scroll" != mD) {
            let DD = !ED[mD].handlers.length,
              kD = aD[mD];
            kD && DD != !kD.handlers.length && (cD.removeEventListener(mD, this.handleEvent), kD = null), kD || cD.addEventListener(mD, this.handleEvent, {
              passive: DD
            })
          } for (let mD in aD) "scroll" == mD || ED[mD] || cD.removeEventListener(mD, this.handleEvent);
        this.handlers = ED
      }
      keydown(DD) {
        if (this.lastKeyCode = DD.keyCode, this.lastKeyTime = Date.now(), 9 == DD.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != DD.keyCode && Sc.indexOf(DD.keyCode) < 0 && (this.tabFocusMode = -1), AD.android && AD.chrome && !DD.synthetic && (13 == DD.keyCode || 8 == DD.keyCode)) return this.view.observer.delayAndroidKey(DD.key, DD.keyCode), !0;
        let ED;
        return !AD.ios || DD.synthetic || DD.altKey || DD.metaKey || DD.shiftKey || !((ED = uc.find((ED => ED.keyCode == DD.keyCode))) && !DD.ctrlKey || yc.indexOf(DD.key) > -1 && DD.ctrlKey) ? (229 != DD.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = ED || DD, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(DD) {
        let ED = this.pendingIOSKey;
        return !!ED && (!("Enter" == ED.key && DD && DD.from < DD.to && /^\S+$/.test(DD.insert.toString())) && (this.pendingIOSKey = void 0, mE(this.view.contentDOM, ED.key, ED.keyCode, ED instanceof KeyboardEvent ? ED : void 0)))
      }
      ignoreDuringComposition(DD) {
        return !(!/^key/.test(DD.type) || DD.synthetic) && (this.composing > 0 || !!(AD.safari && !AD.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(DD) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = DD
      }
      update(DD) {
        this.view.observer.update(DD), this.mouseSelection && this.mouseSelection.update(DD), this.draggedContent && DD.docChanged && (this.draggedContent = this.draggedContent.map(DD.changes)), DD.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function sc(DD, ED) {
      return (aD, cD) => {
        try {
          return ED.call(DD, cD, aD)
        } catch (mD) {
          hE(aD.state, mD)
        }
      }
    }

    function Ic(DD) {
      let ED = Object.create(null);

      function aD(DD) {
        return ED[DD] || (ED[DD] = {
          observers: [],
          handlers: []
        })
      }
      for (let cD of DD) {
        let DD = cD.spec,
          ED = DD && DD.plugin.domEventHandlers,
          mD = DD && DD.plugin.domEventObservers;
        if (ED)
          for (let kD in ED) {
            let DD = ED[kD];
            DD && aD(kD).handlers.push(sc(cD.value, DD))
          }
        if (mD)
          for (let kD in mD) {
            let DD = mD[kD];
            DD && aD(kD).observers.push(sc(cD.value, DD))
          }
      }
      for (let cD in jc) aD(cD).handlers.push(jc[cD]);
      for (let cD in Vc) aD(cD).observers.push(Vc[cD]);
      return ED
    }
    const uc = [{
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
      yc = "dthko",
      Sc = [16, 17, 18, 20, 91, 92, 224, 225];

    function Cc(DD) {
      return .7 * Math.max(0, DD) + 8
    }
    class Fc {
      constructor(DD, ED, aD, mD) {
        this.view = DD, this.startEvent = ED, this.style = aD, this.mustSelect = mD, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = ED, this.scrollParents = OD(DD.contentDOM), this.atoms = DD.state.facet(ca).map((ED => ED(DD)));
        let kD = DD.contentDOM.ownerDocument;
        kD.addEventListener("mousemove", this.move = this.move.bind(this)), kD.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = ED.shiftKey, this.multiple = DD.state.facet(cD.o.allowMultipleSelections) && function(DD, ED) {
          let aD = DD.state.facet(HE);
          return aD.length ? aD[0](ED) : AD.mac ? ED.metaKey : ED.ctrlKey
        }(DD, ED), this.dragging = !(! function(DD, ED) {
          let {
            main: aD
          } = DD.state.selection;
          if (aD.empty) return !1;
          let cD = LD(DD.root);
          if (!cD || 0 == cD.rangeCount) return !0;
          let mD = cD.getRangeAt(0).getClientRects();
          for (let kD = 0; kD < mD.length; kD++) {
            let DD = mD[kD];
            if (DD.left <= ED.clientX && DD.right >= ED.clientX && DD.top <= ED.clientY && DD.bottom >= ED.clientY) return !0
          }
          return !1
        }(DD, ED) || 1 != Gc(ED)) && null
      }
      start(DD) {
        !1 === this.dragging && this.select(DD)
      }
      move(DD) {
        if (0 == DD.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (ED = this.startEvent, aD = DD, Math.max(Math.abs(ED.clientX - aD.clientX), Math.abs(ED.clientY - aD.clientY)) < 10)) return;
        var ED, aD;
        this.select(this.lastEvent = DD);
        let cD = 0,
          mD = 0,
          kD = 0,
          TD = 0,
          vD = this.view.win.innerWidth,
          nD = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: kD,
          right: vD
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: TD,
          bottom: nD
        } = this.scrollParents.y.getBoundingClientRect());
        let sD = va(this.view);
        DD.clientX - sD.left <= kD + 6 ? cD = -Cc(kD - DD.clientX) : DD.clientX + sD.right >= vD - 6 && (cD = Cc(DD.clientX - vD)), DD.clientY - sD.top <= TD + 6 ? mD = -Cc(TD - DD.clientY) : DD.clientY + sD.bottom >= nD - 6 && (mD = Cc(DD.clientY - nD)), this.setScrollSpeed(cD, mD)
      }
      up(DD) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || DD.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let DD = this.view.contentDOM.ownerDocument;
        DD.removeEventListener("mousemove", this.move), DD.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(DD, ED) {
        this.scrollSpeed = {
          x: DD,
          y: ED
        }, DD || ED ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: DD,
          y: ED
        } = this.scrollSpeed;
        DD && this.scrollParents.x && (this.scrollParents.x.scrollLeft += DD, DD = 0), ED && this.scrollParents.y && (this.scrollParents.y.scrollTop += ED, ED = 0), (DD || ED) && this.view.win.scrollBy(DD, ED), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(DD) {
        let {
          view: ED
        } = this, aD = ha(this.atoms, this.style.get(DD, this.extend, this.multiple));
        !this.mustSelect && aD.eq(ED.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: aD,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(DD) {
        DD.transactions.some((DD => DD.isUserEvent("input.type"))) ? this.destroy() : this.style.update(DD) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const jc = Object.create(null),
      Vc = Object.create(null),
      ec = AD.ie && AD.ie_version < 15 || AD.ios && AD.webkit_version < 604;

    function bc(DD, ED, aD) {
      for (let cD of DD.facet(ED)) aD = cD(aD, DD);
      return aD
    }

    function Wc(DD, ED) {
      ED = bc(DD.state, XE, ED);
      let aD, {
          state: mD
        } = DD,
        kD = 1,
        TD = mD.toText(ED),
        vD = TD.lines == mD.selection.zy.length;
      if (null != Kc && mD.selection.zy.every((DD => DD.empty)) && Kc == TD.toString()) {
        let DD = -1;
        aD = mD.changeByRange((aD => {
          let nD = mD.doc.lineAt(aD.from);
          if (nD.from == DD) return {
            range: aD
          };
          DD = nD.from;
          let sD = mD.toText((vD ? TD.line(kD++).text : ED) + mD.lineBreak);
          return {
            changes: {
              from: nD.from,
              insert: sD
            },
            range: cD.n.cursor(aD.from + sD.length)
          }
        }))
      } else aD = vD ? mD.changeByRange((DD => {
        let ED = TD.line(kD++);
        return {
          changes: {
            from: DD.from,
            to: DD.to,
            insert: ED.text
          },
          range: cD.n.cursor(DD.from + ED.length)
        }
      })) : mD.replaceSelection(TD);
      DD.dispatch(aD, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function wc(DD, ED, aD, mD) {
      if (1 == mD) return cD.n.cursor(ED, aD);
      if (2 == mD) return function(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          mD = DD.charCategorizer(ED),
          kD = DD.doc.lineAt(ED),
          TD = ED - kD.from;
        if (0 == kD.length) return cD.n.cursor(ED);
        0 == TD ? aD = 1 : TD == kD.length && (aD = -1);
        let vD = TD,
          nD = TD;
        aD < 0 ? vD = (0, cD.Y)(kD.text, TD, !1) : nD = (0, cD.Y)(kD.text, TD);
        let sD = mD(kD.text.slice(vD, nD));
        for (; vD > 0;) {
          let DD = (0, cD.Y)(kD.text, vD, !1);
          if (mD(kD.text.slice(DD, vD)) != sD) break;
          vD = DD
        }
        for (; nD < kD.length;) {
          let DD = (0, cD.Y)(kD.text, nD);
          if (mD(kD.text.slice(nD, DD)) != sD) break;
          nD = DD
        }
        return cD.n.range(vD + kD.from, nD + kD.from)
      }(DD.state, ED, aD);
      {
        let mD = DD.docView.lineAt(ED, aD),
          kD = DD.state.doc.lineAt(mD ? mD.posAtEnd : ED),
          TD = mD ? mD.posAtStart : kD.from,
          vD = mD ? mD.posAtEnd : kD.to;
        return vD < DD.state.doc.length && vD == kD.to && vD++, cD.n.range(TD, vD)
      }
    }
    Vc.scroll = DD => {
      DD.inputState.lastScrollTop = DD.scrollDOM.scrollTop, DD.inputState.lastScrollLeft = DD.scrollDOM.scrollLeft
    }, Vc.wheel = Vc.mousewheel = DD => {
      DD.inputState.lastWheelEvent = Date.now()
    }, jc.keydown = (DD, ED) => (DD.inputState.setSelectionOrigin("select"), 27 == ED.keyCode && 0 != DD.inputState.tabFocusMode && (DD.inputState.tabFocusMode = Date.now() + 2e3), !1), Vc.touchstart = (DD, ED) => {
      let aD = DD.inputState,
        cD = ED.targetTouches[0];
      aD.lastTouchTime = Date.now(), cD && (aD.lastTouchX = cD.clientX, aD.lastTouchY = cD.clientY), aD.setSelectionOrigin("select.pointer")
    }, Vc.touchmove = DD => {
      DD.inputState.setSelectionOrigin("select.pointer")
    }, jc.mousedown = (DD, ED) => {
      if (DD.observer.flush(), DD.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let aD = null;
      for (let cD of DD.state.facet(rE))
        if (aD = cD(DD, ED), aD) break;
      if (aD || 0 != ED.button || (aD = function(DD, ED) {
          let aD = DD.posAndSideAtCoords({
              x: ED.clientX,
              y: ED.clientY
            }, !1),
            mD = Gc(ED),
            kD = DD.state.selection;
          return {
            update(DD) {
              DD.docChanged && (aD.pos = DD.changes.mapPos(aD.pos), kD = kD.map(DD.changes))
            },
            get(ED, TD, vD) {
              let nD, sD = DD.posAndSideAtCoords({
                  x: ED.clientX,
                  y: ED.clientY
                }, !1),
                ID = wc(DD, sD.pos, sD.assoc, mD);
              if (aD.pos != sD.pos && !TD) {
                let ED = wc(DD, aD.pos, aD.assoc, mD),
                  kD = Math.min(ED.from, ID.from),
                  TD = Math.max(ED.to, ID.to);
                ID = kD < ID.from ? cD.n.range(kD, TD, ID.assoc) : cD.n.range(TD, kD, ID.assoc)
              }
              return TD ? kD.replaceRange(kD.main.extend(ID.from, ID.to, ID.assoc)) : vD && 1 == mD && kD.zy.length > 1 && (nD = function(DD, ED) {
                for (let aD = 0; aD < DD.zy.length; aD++) {
                  let {
                    from: mD,
                    to: kD
                  } = DD.zy[aD];
                  if (mD <= ED && kD >= ED) return cD.n.create(DD.zy.slice(0, aD).concat(DD.zy.slice(aD + 1)), DD.mainIndex == aD ? 0 : DD.mainIndex - (DD.mainIndex > aD ? 1 : 0))
                }
                return null
              }(kD, sD.pos)) ? nD : vD ? kD.addRange(ID) : cD.n.create([ID])
            }
          }
        }(DD, ED)), aD) {
        let cD = !DD.hasFocus;
        DD.inputState.startMouseSelection(new Fc(DD, ED, aD, cD)), cD && DD.observer.ignore((() => {
          aE(DD.contentDOM);
          let ED = DD.root.activeElement;
          ED && !ED.contains(DD.contentDOM) && ED.blur()
        }));
        let mD = DD.inputState.mouseSelection;
        if (mD) return mD.start(ED), !1 === mD.dragging
      } else DD.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Mc = AD.ie && AD.ie_version <= 11;
    let Ac = null,
      Pc = 0,
      Nc = 0;

    function Gc(DD) {
      if (!Mc) return DD.detail;
      let ED = Ac,
        aD = Nc;
      return Ac = DD, Nc = Date.now(), Pc = !ED || aD > Date.now() - 400 && Math.abs(ED.clientX - DD.clientX) < 2 && Math.abs(ED.clientY - DD.clientY) < 2 ? (Pc + 1) % 3 : 1
    }

    function tc(DD, ED, aD, cD) {
      if (!(aD = bc(DD.state, XE, aD))) return;
      let mD = DD.posAtCoords({
          x: ED.clientX,
          y: ED.clientY
        }, !1),
        {
          draggedContent: kD
        } = DD.inputState,
        TD = cD && kD && function(DD, ED) {
          let aD = DD.state.facet(QE);
          return aD.length ? aD[0](ED) : AD.mac ? !ED.altKey : !ED.ctrlKey
        }(DD, ED) ? {
          from: kD.from,
          to: kD.to
        } : null,
        vD = {
          from: mD,
          insert: aD
        },
        nD = DD.state.changes(TD ? [TD, vD] : vD);
      DD.focus(), DD.dispatch({
        changes: nD,
        selection: {
          anchor: nD.mapPos(mD, -1),
          head: nD.mapPos(mD, 1)
        },
        userEvent: TD ? "move.drop" : "input.drop"
      }), DD.inputState.draggedContent = null
    }
    jc.dragstart = (DD, ED) => {
      let {
        selection: {
          main: aD
        }
      } = DD.state;
      if (ED.target.draggable) {
        let mD = DD.docView.tile.nearest(ED.target);
        if (mD && mD.isWidget()) {
          let DD = mD.posAtStart,
            ED = DD + mD.length;
          (DD >= aD.to || ED <= aD.from) && (aD = cD.n.range(DD, ED))
        }
      }
      let {
        inputState: mD
      } = DD;
      return mD.mouseSelection && (mD.mouseSelection.dragging = !0), mD.draggedContent = aD, ED.dataTransfer && (ED.dataTransfer.setData("Text", bc(DD.state, oE, DD.state.sliceDoc(aD.from, aD.to))), ED.dataTransfer.effectAllowed = "copyMove"), !1
    }, jc.dragend = DD => (DD.inputState.draggedContent = null, !1), jc.drop = (DD, ED) => {
      if (!ED.dataTransfer) return !1;
      if (DD.state.readOnly) return !0;
      let aD = ED.dataTransfer.files;
      if (aD && aD.length) {
        let cD = Array(aD.length),
          mD = 0,
          kD = () => {
            ++mD == aD.length && tc(DD, ED, cD.filter((DD => null != DD)).join(DD.state.lineBreak), !1)
          };
        for (let DD = 0; DD < aD.length; DD++) {
          let ED = new FileReader;
          ED.onerror = kD, ED.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(ED.result) || (cD[DD] = ED.result), kD()
          }, ED.readAsText(aD[DD])
        }
        return !0
      } {
        let aD = ED.dataTransfer.getData("Text");
        if (aD) return tc(DD, ED, aD, !0), !0
      }
      return !1
    }, jc.paste = (DD, ED) => {
      if (DD.state.readOnly) return !0;
      DD.observer.flush();
      let aD = ec ? null : ED.clipboardData;
      return aD ? (Wc(DD, aD.getData("text/plain") || aD.getData("text/uri-list")), !0) : (function(DD) {
        let ED = DD.dom.parentNode;
        if (!ED) return;
        let aD = ED.appendChild(document.createElement("textarea"));
        aD.style.cssText = "position: fixed; left: -10000px; top: 10px", aD.focus(), setTimeout((() => {
          DD.focus(), aD.remove(), Wc(DD, aD.value)
        }), 50)
      }(DD), !1)
    };
    let Kc = null;
    jc.copy = jc.cut = (DD, ED) => {
      if (!iD(DD.contentDOM, DD.observer.selectionRange)) return !1;
      let {
        text: aD,
        zy: cD,
        linewise: mD
      } = function(DD) {
        let ED = [],
          aD = [],
          cD = !1;
        for (let mD of DD.selection.zy) mD.empty || (ED.push(DD.sliceDoc(mD.from, mD.to)), aD.push(mD));
        if (!ED.length) {
          let mD = -1;
          for (let {
              from: cD
            }
            of DD.selection.zy) {
            let kD = DD.doc.lineAt(cD);
            kD.number > mD && (ED.push(kD.text), aD.push({
              from: kD.from,
              to: Math.min(DD.doc.length, kD.to + 1)
            })), mD = kD.number
          }
          cD = !0
        }
        return {
          text: bc(DD, oE, ED.join(DD.lineBreak)),
          zy: aD,
          linewise: cD
        }
      }(DD.state);
      if (!aD && !mD) return !1;
      Kc = mD ? aD : null, "cut" != ED.type || DD.state.readOnly || DD.dispatch({
        changes: cD,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let kD = ec ? null : ED.clipboardData;
      return kD ? (kD.clearData(), kD.setData("text/plain", aD), !0) : (function(DD, ED) {
        let aD = DD.dom.parentNode;
        if (!aD) return;
        let cD = aD.appendChild(document.createElement("textarea"));
        cD.style.cssText = "position: fixed; left: -10000px; top: 10px", cD.value = ED, cD.focus(), cD.selectionEnd = ED.length, cD.selectionStart = 0, setTimeout((() => {
          cD.remove(), DD.focus()
        }), 50)
      }(DD, aD), !1)
    };
    const Hc = cD.e.define();

    function Qc(DD, ED) {
      let aD = [];
      for (let cD of DD.facet(RE)) {
        let mD = cD(DD, ED);
        mD && aD.push(mD)
      }
      return aD.length ? DD.update({
        effects: aD,
        annotations: Hc.of(!0)
      }) : null
    }

    function rc(DD) {
      setTimeout((() => {
        let ED = DD.hasFocus;
        if (ED != DD.inputState.notifiedFocused) {
          let aD = Qc(DD.state, ED);
          aD ? DD.dispatch(aD) : DD.update([])
        }
      }), 10)
    }
    Vc.focus = DD => {
      DD.inputState.lastFocusTime = Date.now(), DD.scrollDOM.scrollTop || !DD.inputState.lastScrollTop && !DD.inputState.lastScrollLeft || (DD.scrollDOM.scrollTop = DD.inputState.lastScrollTop, DD.scrollDOM.scrollLeft = DD.inputState.lastScrollLeft), rc(DD)
    }, Vc.blur = DD => {
      DD.observer.clearSelectionRange(), rc(DD)
    }, Vc.compositionstart = Vc.compositionupdate = DD => {
      DD.observer.editContext || (null == DD.inputState.compositionFirstChange && (DD.inputState.compositionFirstChange = !0), DD.inputState.composing < 0 && (DD.inputState.composing = 0))
    }, Vc.compositionend = DD => {
      DD.observer.editContext || (DD.inputState.composing = -1, DD.inputState.compositionEndedAt = Date.now(), DD.inputState.compositionPendingKey = !0, DD.inputState.compositionPendingChange = DD.observer.pendingRecords().length > 0, DD.inputState.compositionFirstChange = null, AD.chrome && AD.android ? DD.observer.flushSoon() : DD.inputState.compositionPendingChange ? Promise.resolve().then((() => DD.observer.flush())) : setTimeout((() => {
        DD.inputState.composing < 0 && DD.docView.hasComposition && DD.update([])
      }), 50))
    }, Vc.contextmenu = DD => {
      DD.inputState.lastContextMenu = Date.now()
    }, jc.beforeinput = (DD, ED) => {
      var aD, cD;
      if ("insertText" != ED.inputType && "insertCompositionText" != ED.inputType || (DD.inputState.insertingText = ED.data, DD.inputState.insertingTextAt = Date.now()), "insertReplacementText" == ED.inputType && DD.observer.editContext) {
        let cD = null === (aD = ED.dataTransfer) || void 0 === aD ? void 0 : aD.getData("text/plain"),
          mD = ED.getTargetRanges();
        if (cD && mD.length) {
          let ED = mD[0],
            aD = DD.posAtDOM(ED.startContainer, ED.startOffset),
            kD = DD.posAtDOM(ED.endContainer, ED.endOffset);
          return kc(DD, {
            from: aD,
            to: kD,
            insert: DD.state.toText(cD)
          }, null), !0
        }
      }
      let mD;
      if (AD.chrome && AD.android && (mD = uc.find((DD => DD.inputType == ED.inputType))) && (DD.observer.delayAndroidKey(mD.key, mD.keyCode), "Backspace" == mD.key || "Delete" == mD.key)) {
        let ED = (null === (cD = window.visualViewport) || void 0 === cD ? void 0 : cD.height) || 0;
        setTimeout((() => {
          var aD;
          ((null === (aD = window.visualViewport) || void 0 === aD ? void 0 : aD.height) || 0) > ED + 10 && DD.hasFocus && (DD.contentDOM.blur(), DD.focus())
        }), 100)
      }
      return AD.ios && "deleteContentForward" == ED.inputType && DD.observer.flushSoon(), AD.safari && "insertText" == ED.inputType && DD.inputState.composing >= 0 && setTimeout((() => Vc.compositionend(DD, ED)), 20), !1
    };
    const qc = new Set;
    const Bc = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let Jc = !1;

    function Rc() {
      Jc = !1
    }
    class Xc {
      constructor(DD) {
        this.lineWrapping = DD, this.doc = cD.H.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(DD, ED) {
        let aD = this.doc.lineAt(ED).number - this.doc.lineAt(DD).number + 1;
        return this.lineWrapping && (aD += Math.max(0, Math.ceil((ED - DD - aD * this.lineLength * .5) / this.lineLength))), this.lineHeight * aD
      }
      heightForLine(DD) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((DD - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(DD) {
        return this.doc = DD, this
      }
      mustRefreshForWrapping(DD) {
        return Bc.indexOf(DD) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(DD) {
        let ED = !1;
        for (let aD = 0; aD < DD.length; aD++) {
          let cD = DD[aD];
          cD < 0 ? aD++ : this.heightSamples[Math.floor(10 * cD)] || (ED = !0, this.heightSamples[Math.floor(10 * cD)] = !0)
        }
        return ED
      }
      refresh(DD, ED, aD, cD, mD, kD) {
        let TD = Bc.indexOf(DD) > -1,
          vD = Math.abs(ED - this.lineHeight) > .3 || this.lineWrapping != TD || Math.abs(aD - this.charWidth) > .1;
        if (this.lineWrapping = TD, this.lineHeight = ED, this.charWidth = aD, this.textHeight = cD, this.lineLength = mD, vD) {
          this.heightSamples = {};
          for (let DD = 0; DD < kD.length; DD++) {
            let ED = kD[DD];
            ED < 0 ? DD++ : this.heightSamples[Math.floor(10 * ED)] = !0
          }
        }
        return vD
      }
    }
    class oc {
      constructor(DD, ED) {
        this.from = DD, this.heights = ED, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Lc {
      constructor(DD, ED, aD, cD, mD) {
        this.from = DD, this.length = ED, this.top = aD, this.height = cD, this._content = mD
      }
      get type() {
        return "number" == typeof this._content ? QD.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof JD ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(DD) {
        let ED = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(DD._content) ? DD._content : [DD]);
        return new Lc(this.from, this.length + DD.length, this.top, this.height + DD.height, ED)
      }
    }
    var xc = function(DD) {
      return DD[DD.ByPos = 0] = "ByPos", DD[DD.ByHeight = 1] = "ByHeight", DD[DD.ByPosNoHeight = 2] = "ByPosNoHeight", DD
    }(xc || (xc = {}));
    const ic = .001;
    class zc {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = DD, this.height = ED, this.flags = aD
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(DD) {
        this.flags = (DD ? 2 : 0) | -3 & this.flags
      }
      setHeight(DD) {
        this.height != DD && (Math.abs(this.height - DD) > ic && (Jc = !0), this.height = DD)
      }
      replace(DD, ED, aD) {
        return zc.of(aD)
      }
      decomposeLeft(DD, ED) {
        ED.push(this)
      }
      decomposeRight(DD, ED) {
        ED.push(this)
      }
      applyChanges(DD, ED, aD, cD) {
        let mD = this,
          kD = aD.doc;
        for (let TD = cD.length - 1; TD >= 0; TD--) {
          let {
            fromA: vD,
            toA: nD,
            fromB: sD,
            toB: ID
          } = cD[TD], uD = mD.lineAt(vD, xc.ByPosNoHeight, aD.setDoc(ED), 0, 0), yD = uD.to >= nD ? uD : mD.lineAt(nD, xc.ByPosNoHeight, aD, 0, 0);
          for (ID += yD.to - nD, nD = yD.to; TD > 0 && uD.from <= cD[TD - 1].toA;) vD = cD[TD - 1].fromA, sD = cD[TD - 1].fromB, TD--, vD < uD.from && (uD = mD.lineAt(vD, xc.ByPosNoHeight, aD, 0, 0));
          sD += uD.from - vD, vD = uD.from;
          let SD = Zc.build(aD.setDoc(kD), DD, sD, ID);
          mD = fc(mD, mD.replace(vD, nD, SD))
        }
        return mD.updateHeight(aD, 0)
      }
      static empty() {
        return new Yc(0, 0, 0)
      }
      static of (DD) {
        if (1 == DD.length) return DD[0];
        let ED = 0,
          aD = DD.length,
          cD = 0,
          mD = 0;
        for (;;)
          if (ED == aD)
            if (cD > 2 * mD) {
              let mD = DD[ED - 1];
              mD.break ? DD.splice(--ED, 1, mD.left, null, mD.right) : DD.splice(--ED, 1, mD.left, mD.right), aD += 1 + mD.break, cD -= mD.size
            } else {
              if (!(mD > 2 * cD)) break;
              {
                let ED = DD[aD];
                ED.break ? DD.splice(aD, 1, ED.left, null, ED.right) : DD.splice(aD, 1, ED.left, ED.right), aD += 2 + ED.break, mD -= ED.size
              }
            }
        else if (cD < mD) {
          let aD = DD[ED++];
          aD && (cD += aD.size)
        } else {
          let ED = DD[--aD];
          ED && (mD += ED.size)
        }
        let kD = 0;
        return null == DD[ED - 1] ? (kD = 1, ED--) : null == DD[ED] && (kD = 1, aD++), new pc(zc.of(DD.slice(0, ED)), kD, zc.of(DD.slice(aD)))
      }
    }

    function fc(DD, ED) {
      return DD == ED ? DD : (DD.constructor != ED.constructor && (Jc = !0), ED)
    }
    zc.prototype.size = 1;
    const lc = rD.replace({});
    class hc extends zc {
      constructor(DD, ED, aD) {
        super(DD, ED), this.deco = aD, this.spaceAbove = 0
      }
      mainBlock(DD, ED) {
        return new Lc(ED, this.length, DD + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(DD, ED, aD, cD) {
        return this.spaceAbove && DD < aD + this.spaceAbove ? new Lc(cD, 0, aD, this.spaceAbove, lc) : this.mainBlock(aD, cD)
      }
      lineAt(DD, ED, aD, cD, mD) {
        let kD = this.mainBlock(cD, mD);
        return this.spaceAbove ? this.blockAt(0, aD, cD, mD).join(kD) : kD
      }
      forEachLine(DD, ED, aD, cD, mD, kD) {
        DD <= mD + this.length && ED >= mD && kD(this.lineAt(0, xc.ByPos, aD, cD, mD))
      }
      setMeasuredHeight(DD) {
        let ED = DD.heights[DD.index++];
        ED < 0 ? (this.spaceAbove = -ED, ED = DD.heights[DD.index++]) : this.spaceAbove = 0, this.setHeight(ED)
      }
      updateHeight(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aD = arguments.length > 3 ? arguments[3] : void 0;
        return aD && aD.from <= ED && aD.more && this.setMeasuredHeight(aD), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class Yc extends hc {
      constructor(DD, ED, aD) {
        super(DD, ED, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = aD
      }
      mainBlock(DD, ED) {
        return new Lc(ED, this.length, DD + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(DD, ED, aD) {
        let cD = aD[0];
        return 1 == aD.length && (cD instanceof Yc || cD instanceof Uc && 4 & cD.flags) && Math.abs(this.length - cD.length) < 10 ? (cD instanceof Uc ? cD = new Yc(cD.length, this.height, this.spaceAbove) : cD.height = this.height, this.outdated || (cD.outdated = !1), cD) : zc.of(aD)
      }
      updateHeight(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          cD = arguments.length > 3 ? arguments[3] : void 0;
        return cD && cD.from <= ED && cD.more ? this.setMeasuredHeight(cD) : (aD || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, DD.heightForLine(this.length - this.collapsed)) + this.breaks * DD.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class Uc extends zc {
      constructor(DD) {
        super(DD, 0)
      }
      heightMetrics(DD, ED) {
        let aD, cD = DD.doc.lineAt(ED).number,
          mD = DD.doc.lineAt(ED + this.length).number,
          kD = mD - cD + 1,
          TD = 0;
        if (DD.lineWrapping) {
          let ED = Math.min(this.height, DD.lineHeight * kD);
          aD = ED / kD, this.length > kD + 1 && (TD = (this.height - ED) / (this.length - kD - 1))
        } else aD = this.height / kD;
        return {
          firstLine: cD,
          lastLine: mD,
          perLine: aD,
          perChar: TD
        }
      }
      blockAt(DD, ED, aD, cD) {
        let {
          firstLine: mD,
          lastLine: kD,
          perLine: TD,
          perChar: vD
        } = this.heightMetrics(ED, cD);
        if (ED.lineWrapping) {
          let mD = cD + (DD < ED.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (DD - aD) / this.height)) * this.length)),
            kD = ED.doc.lineAt(mD),
            nD = TD + kD.length * vD,
            sD = Math.max(aD, DD - nD / 2);
          return new Lc(kD.from, kD.length, sD, nD, 0)
        } {
          let cD = Math.max(0, Math.min(kD - mD, Math.floor((DD - aD) / TD))),
            {
              from: vD,
              length: nD
            } = ED.doc.line(mD + cD);
          return new Lc(vD, nD, aD + TD * cD, TD, 0)
        }
      }
      lineAt(DD, ED, aD, cD, mD) {
        if (ED == xc.ByHeight) return this.blockAt(DD, aD, cD, mD);
        if (ED == xc.ByPosNoHeight) {
          let {
            from: ED,
            to: cD
          } = aD.doc.lineAt(DD);
          return new Lc(ED, cD - ED, 0, 0, 0)
        }
        let {
          firstLine: kD,
          perLine: TD,
          perChar: vD
        } = this.heightMetrics(aD, mD), nD = aD.doc.lineAt(DD), sD = TD + nD.length * vD, ID = nD.number - kD, uD = cD + TD * ID + vD * (nD.from - mD - ID);
        return new Lc(nD.from, nD.length, Math.max(cD, Math.min(uD, cD + this.height - sD)), sD, 0)
      }
      forEachLine(DD, ED, aD, cD, mD, kD) {
        DD = Math.max(DD, mD), ED = Math.min(ED, mD + this.length);
        let {
          firstLine: TD,
          perLine: vD,
          perChar: nD
        } = this.heightMetrics(aD, mD);
        for (let sD = DD, ID = cD; sD <= ED;) {
          let ED = aD.doc.lineAt(sD);
          if (sD == DD) {
            let aD = ED.number - TD;
            ID += vD * aD + nD * (DD - mD - aD)
          }
          let cD = vD + nD * ED.length;
          kD(new Lc(ED.from, ED.length, ID, cD, 0)), ID += cD, sD = ED.to + 1
        }
      }
      replace(DD, ED, aD) {
        let cD = this.length - ED;
        if (cD > 0) {
          let DD = aD[aD.length - 1];
          DD instanceof Uc ? aD[aD.length - 1] = new Uc(DD.length + cD) : aD.push(null, new Uc(cD - 1))
        }
        if (DD > 0) {
          let ED = aD[0];
          ED instanceof Uc ? aD[0] = new Uc(DD + ED.length) : aD.unshift(new Uc(DD - 1), null)
        }
        return zc.of(aD)
      }
      decomposeLeft(DD, ED) {
        ED.push(new Uc(DD - 1), null)
      }
      decomposeRight(DD, ED) {
        ED.push(null, new Uc(this.length - DD - 1))
      }
      updateHeight(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          cD = arguments.length > 3 ? arguments[3] : void 0,
          mD = ED + this.length;
        if (cD && cD.from <= ED + this.length && cD.more) {
          let aD = [],
            kD = Math.max(ED, cD.from),
            TD = -1;
          for (cD.from > ED && aD.push(new Uc(cD.from - ED - 1).updateHeight(DD, ED)); kD <= mD && cD.more;) {
            let ED = DD.doc.lineAt(kD).length;
            aD.length && aD.push(null);
            let mD = cD.heights[cD.index++],
              vD = 0;
            mD < 0 && (vD = -mD, mD = cD.heights[cD.index++]), -1 == TD ? TD = mD : Math.abs(mD - TD) >= ic && (TD = -2);
            let nD = new Yc(ED, mD, vD);
            nD.outdated = !1, aD.push(nD), kD += ED + 1
          }
          kD <= mD && aD.push(null, new Uc(mD - kD).updateHeight(DD, kD));
          let vD = zc.of(aD);
          return (TD < 0 || Math.abs(vD.height - this.height) >= ic || Math.abs(TD - this.heightMetrics(DD, ED).perLine) >= ic) && (Jc = !0), fc(this, vD)
        }
        return (aD || this.outdated) && (this.setHeight(DD.heightForGap(ED, ED + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class pc extends zc {
      constructor(DD, ED, aD) {
        super(DD.length + ED + aD.length, DD.height + aD.height, ED | (DD.outdated || aD.outdated ? 2 : 0)), this.left = DD, this.right = aD, this.size = DD.size + aD.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(DD, ED, aD, cD) {
        let mD = aD + this.left.height;
        return DD < mD ? this.left.blockAt(DD, ED, aD, cD) : this.right.blockAt(DD, ED, mD, cD + this.left.length + this.break)
      }
      lineAt(DD, ED, aD, cD, mD) {
        let kD = cD + this.left.height,
          TD = mD + this.left.length + this.break,
          vD = ED == xc.ByHeight ? DD < kD : DD < TD,
          nD = vD ? this.left.lineAt(DD, ED, aD, cD, mD) : this.right.lineAt(DD, ED, aD, kD, TD);
        if (this.break || (vD ? nD.to < TD : nD.from > TD)) return nD;
        let sD = ED == xc.ByPosNoHeight ? xc.ByPosNoHeight : xc.ByPos;
        return vD ? nD.join(this.right.lineAt(TD, sD, aD, kD, TD)) : this.left.lineAt(TD, sD, aD, cD, mD).join(nD)
      }
      forEachLine(DD, ED, aD, cD, mD, kD) {
        let TD = cD + this.left.height,
          vD = mD + this.left.length + this.break;
        if (this.break) DD < vD && this.left.forEachLine(DD, ED, aD, cD, mD, kD), ED >= vD && this.right.forEachLine(DD, ED, aD, TD, vD, kD);
        else {
          let nD = this.lineAt(vD, xc.ByPos, aD, cD, mD);
          DD < nD.from && this.left.forEachLine(DD, nD.from - 1, aD, cD, mD, kD), nD.to >= DD && nD.from <= ED && kD(nD), ED > nD.to && this.right.forEachLine(nD.to + 1, ED, aD, TD, vD, kD)
        }
      }
      replace(DD, ED, aD) {
        let cD = this.left.length + this.break;
        if (ED < cD) return this.balanced(this.left.replace(DD, ED, aD), this.right);
        if (DD > this.left.length) return this.balanced(this.left, this.right.replace(DD - cD, ED - cD, aD));
        let mD = [];
        DD > 0 && this.decomposeLeft(DD, mD);
        let kD = mD.length;
        for (let TD of aD) mD.push(TD);
        if (DD > 0 && gc(mD, kD - 1), ED < this.length) {
          let DD = mD.length;
          this.decomposeRight(ED, mD), gc(mD, DD)
        }
        return zc.of(mD)
      }
      decomposeLeft(DD, ED) {
        let aD = this.left.length;
        if (DD <= aD) return this.left.decomposeLeft(DD, ED);
        ED.push(this.left), this.break && (aD++, DD >= aD && ED.push(null)), DD > aD && this.right.decomposeLeft(DD - aD, ED)
      }
      decomposeRight(DD, ED) {
        let aD = this.left.length,
          cD = aD + this.break;
        if (DD >= cD) return this.right.decomposeRight(DD - cD, ED);
        DD < aD && this.left.decomposeRight(DD, ED), this.break && DD < cD && ED.push(null), ED.push(this.right)
      }
      balanced(DD, ED) {
        return DD.size > 2 * ED.size || ED.size > 2 * DD.size ? zc.of(this.break ? [DD, null, ED] : [DD, ED]) : (this.left = fc(this.left, DD), this.right = fc(this.right, ED), this.setHeight(DD.height + ED.height), this.outdated = DD.outdated || ED.outdated, this.size = DD.size + ED.size, this.length = DD.length + this.break+ED.length, this)
      }
      updateHeight(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          cD = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: mD,
            right: kD
          } = this,
          TD = ED + mD.length + this.break,
          vD = null;
        return cD && cD.from <= ED + mD.length && cD.more ? vD = mD = mD.updateHeight(DD, ED, aD, cD) : mD.updateHeight(DD, ED, aD), cD && cD.from <= TD + kD.length && cD.more ? vD = kD = kD.updateHeight(DD, TD, aD, cD) : kD.updateHeight(DD, TD, aD), vD ? this.balanced(mD, kD) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function gc(DD, ED) {
      let aD, cD;
      null == DD[ED] && (aD = DD[ED - 1]) instanceof Uc && (cD = DD[ED + 1]) instanceof Uc && DD.splice(ED - 1, 3, new Uc(aD.length + 1 + cD.length))
    }
    class Zc {
      constructor(DD, ED) {
        this.pos = DD, this.oracle = ED, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = DD
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(DD, ED) {
        if (this.lineStart > -1) {
          let DD = Math.min(ED, this.lineEnd),
            aD = this.nodes[this.nodes.length - 1];
          aD instanceof Yc ? aD.length += DD - this.pos : (DD > this.pos || !this.isCovered) && this.nodes.push(new Yc(DD - this.pos, -1, 0)), this.writtenTo = DD, ED > DD && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = ED
      }
      point(DD, ED, aD) {
        if (DD < ED || aD.heightRelevant) {
          let cD = aD.widget ? aD.widget.estimatedHeight : 0,
            mD = aD.widget ? aD.widget.lineBreaks : 0;
          cD < 0 && (cD = this.oracle.lineHeight);
          let kD = ED - DD;
          aD.block ? this.addBlock(new hc(kD, cD, aD)) : (kD || mD || cD >= 5) && this.addLineDeco(cD, mD, kD)
        } else ED > DD && this.span(DD, ED);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: DD,
          to: ED
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = DD, this.lineEnd = ED, this.writtenTo < DD && ((this.writtenTo < DD - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, DD - 1)), this.nodes.push(null)), this.pos > DD && this.nodes.push(new Yc(this.pos - DD, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(DD, ED) {
        let aD = new Uc(ED - DD);
        return this.oracle.doc.lineAt(DD).to == ED && (aD.flags |= 4), aD
      }
      ensureLine() {
        this.enterLine();
        let DD = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (DD instanceof Yc) return DD;
        let ED = new Yc(0, -1, 0);
        return this.nodes.push(ED), ED
      }
      addBlock(DD) {
        this.enterLine();
        let ED = DD.deco;
        ED && ED.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(DD), this.writtenTo = this.pos = this.pos + DD.length, ED && ED.endSide > 0 && (this.covering = DD)
      }
      addLineDeco(DD, ED, aD) {
        let cD = this.ensureLine();
        cD.length += aD, cD.collapsed += aD, cD.widgetHeight = Math.max(cD.widgetHeight, DD), cD.breaks += ED, this.writtenTo = this.pos = this.pos + aD
      }
      finish(DD) {
        let ED = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || ED instanceof Yc || this.isCovered ? (this.writtenTo < this.pos || null == ED) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new Yc(0, -1, 0));
        let aD = DD;
        for (let cD of this.nodes) cD instanceof Yc && cD.updateHeight(this.oracle, aD), aD += cD ? cD.length : 1;
        return this.nodes
      }
      static build(DD, ED, aD, mD) {
        let kD = new Zc(aD, DD);
        return cD.z.spans(ED, aD, mD, kD, 0), kD.finish(aD)
      }
    }
    class Oc {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(DD, ED, aD, cD) {
        (DD < ED || aD && aD.heightRelevant || cD && cD.heightRelevant) && XD(DD, ED, this.changes, 5)
      }
    }

    function dc(DD, ED) {
      let aD = DD.getBoundingClientRect(),
        cD = DD.ownerDocument,
        mD = cD.defaultView || window,
        kD = Math.max(0, aD.left),
        TD = Math.min(mD.innerWidth, aD.right),
        vD = Math.max(0, aD.top),
        nD = Math.min(mD.innerHeight, aD.bottom);
      for (let sD = DD.parentNode; sD && sD != cD.body;)
        if (1 == sD.nodeType) {
          let ED = sD,
            aD = window.getComputedStyle(ED);
          if ((ED.scrollHeight > ED.clientHeight || ED.scrollWidth > ED.clientWidth) && "visible" != aD.overflow) {
            let aD = ED.getBoundingClientRect();
            kD = Math.max(kD, aD.left), TD = Math.min(TD, aD.right), vD = Math.max(vD, aD.top), nD = Math.min(sD == DD.parentNode ? mD.innerHeight : nD, aD.bottom)
          }
          sD = "absolute" == aD.position || "fixed" == aD.position ? ED.offsetParent : ED.parentNode
        } else {
          if (11 != sD.nodeType) break;
          sD = sD.host
        } return {
        left: kD - aD.left,
        right: Math.max(kD, TD) - aD.left,
        top: vD - (aD.top + ED),
        bottom: Math.max(vD, nD) - (aD.top + ED)
      }
    }

    function Dm(DD, ED) {
      let aD = DD.getBoundingClientRect();
      return {
        left: 0,
        right: aD.right - aD.left,
        top: ED,
        bottom: aD.bottom - (aD.top + ED)
      }
    }
    class Em {
      constructor(DD, ED, aD, cD) {
        this.from = DD, this.to = ED, this.size = aD, this.displaySize = cD
      }
      static same(DD, ED) {
        if (DD.length != ED.length) return !1;
        for (let aD = 0; aD < DD.length; aD++) {
          let cD = DD[aD],
            mD = ED[aD];
          if (cD.from != mD.from || cD.to != mD.to || cD.size != mD.size) return !1
        }
        return !0
      }
      draw(DD, ED) {
        return rD.replace({
          widget: new am(this.displaySize * (ED ? DD.scaleY : DD.scaleX), ED)
        }).range(this.from, this.to)
      }
    }
    class am extends HD {
      constructor(DD, ED) {
        super(), this.size = DD, this.vertical = ED
      }
      eq(DD) {
        return DD.size == this.size && DD.vertical == this.vertical
      }
      toDOM() {
        let DD = document.createElement("div");
        return this.vertical ? DD.style.height = this.size + "px" : (DD.style.width = this.size + "px", DD.style.height = "2px", DD.style.display = "inline-block"), DD
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class cm {
      constructor(DD, ED) {
        this.view = DD, this.state = ED, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = nm, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = sE.LTR, this.YED = [], this.mustEnforceCursorAssoc = !1;
        let aD = ED.facet(dE).some((DD => "function" != typeof DD && "cm-lineWrapping" == DD.class));
        this.heightOracle = new Xc(aD), this.stateDeco = sm(ED), this.heightMap = zc.empty().applyChanges(this.stateDeco, cD.H.empty, this.heightOracle.setDoc(ED.doc), [new sa(0, 0, 0, ED.doc.length)]);
        for (let cD = 0; cD < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); cD++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = rD.set(this.lineGaps.map((DD => DD.draw(this, !1)))), this.scrollParent = DD.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let DD = [this.viewport],
          {
            main: ED
          } = this.state.selection;
        for (let aD = 0; aD <= 1; aD++) {
          let cD = aD ? ED.head : ED.anchor;
          if (!DD.some((DD => {
              let {
                from: ED,
                to: aD
              } = DD;
              return cD >= ED && cD <= aD
            }))) {
            let {
              from: ED,
              to: aD
            } = this.lineBlockAt(cD);
            DD.push(new mm(ED, aD))
          }
        }
        return this.viewports = DD.sort(((DD, ED) => DD.from - ED.from)), this.updateScaler()
      }
      updateScaler() {
        let DD = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? nm : new Im(this.heightOracle, this.heightMap, this.viewports), DD.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (DD => {
          this.viewportLines.push(um(DD, this.scaler))
        }))
      }
      update(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = DD.state;
        let aD = this.stateDeco;
        this.stateDeco = sm(this.state);
        let mD = DD.changedRanges,
          kD = sa.extendWithRanges(mD, function(DD, ED, aD) {
            let mD = new Oc;
            return cD.z.compare(DD, ED, aD, mD, 0), mD.changes
          }(aD, this.stateDeco, DD ? DD.changes : cD.ChangeSet.empty(this.state.doc.length))),
          TD = this.heightMap.height,
          vD = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Rc(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, DD.startState.doc, this.heightOracle.setDoc(this.state.doc), kD), (this.heightMap.height != TD || Jc) && (DD.flags |= 2), vD ? (this.scrollAnchorPos = DD.changes.mapPos(vD.from, -1), this.scrollAnchorHeight = vD.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = TD);
        let nD = kD.length ? this.mapViewport(this.viewport, DD.changes) : this.viewport;
        (ED && (ED.range.head < nD.from || ED.range.head > nD.to) || !this.viewportIsAppropriate(nD)) && (nD = this.getViewport(0, ED));
        let sD = nD.from != this.viewport.from || nD.to != this.viewport.to;
        this.viewport = nD, DD.flags |= this.updateForViewport(), (sD || !DD.changes.empty || 2 & DD.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, DD.changes))), DD.flags |= this.computeVisibleRanges(DD.changes), ED && (this.scrollTarget = ED), !this.mustEnforceCursorAssoc && (DD.selectionSet || DD.focusChanged) && DD.view.lineWrapping && DD.state.selection.main.empty && DD.state.selection.main.assoc && !DD.state.facet(xE) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: DD
        } = this, ED = DD.contentDOM, aD = window.getComputedStyle(ED), mD = this.heightOracle, kD = aD.whiteSpace;
        this.defaultTextDirection = "rtl" == aD.direction ? sE.RTL : sE.LTR;
        let TD = this.heightOracle.mustRefreshForWrapping(kD) || "refresh" === this.mustMeasureContent,
          vD = ED.getBoundingClientRect(),
          nD = TD || this.mustMeasureContent || this.contentDOMHeight != vD.height;
        this.contentDOMHeight = vD.height, this.mustMeasureContent = !1;
        let sD = 0,
          ID = 0;
        if (vD.width && vD.height) {
          let {
            scaleX: DD,
            scaleY: aD
          } = ZD(ED, vD);
          (DD > .005 && Math.abs(this.scaleX - DD) > .005 || aD > .005 && Math.abs(this.scaleY - aD) > .005) && (this.scaleX = DD, this.scaleY = aD, sD |= 16, TD = nD = !0)
        }
        let uD = (parseInt(aD.paddingTop) || 0) * this.scaleY,
          yD = (parseInt(aD.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == uD && this.paddingBottom == yD || (this.paddingTop = uD, this.paddingBottom = yD, sD |= 18), this.editorWidth != DD.scrollDOM.clientWidth && (mD.lineWrapping && (nD = !0), this.editorWidth = DD.scrollDOM.clientWidth, sD |= 16);
        let SD = OD(this.view.contentDOM, !1).y;
        SD != this.scrollParent && (this.scrollParent = SD, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let CD = this.getScrollOffset();
        this.scrollOffset != CD && (this.scrollAnchorHeight = -1, this.scrollOffset = CD), this.scrolledToBottom = kE(this.scrollParent || DD.win);
        let FD = (this.printing ? Dm : dc)(ED, this.paddingTop),
          jD = FD.top - this.pixelViewport.top,
          VD = FD.bottom - this.pixelViewport.bottom;
        this.pixelViewport = FD;
        let eD = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (eD != this.inView && (this.inView = eD, eD && (nD = !0)), !this.inView && !this.scrollTarget && ! function(DD) {
            let ED = DD.getBoundingClientRect(),
              aD = DD.ownerDocument.defaultView || window;
            return ED.left < aD.innerWidth && ED.right > 0 && ED.top < aD.innerHeight && ED.bottom > 0
          }(DD.dom)) return 0;
        let bD = vD.width;
        if (this.contentDOMWidth == bD && this.editorHeight == DD.scrollDOM.clientHeight || (this.contentDOMWidth = vD.width, this.editorHeight = DD.scrollDOM.clientHeight, sD |= 16), nD) {
          let ED = DD.docView.measureVisibleLineHeights(this.viewport);
          if (mD.mustRefreshForHeights(ED) && (TD = !0), TD || mD.lineWrapping && Math.abs(bD - this.contentDOMWidth) > mD.charWidth) {
            let {
              lineHeight: aD,
              charWidth: cD,
              textHeight: vD
            } = DD.docView.measureTextSize();
            TD = aD > 0 && mD.refresh(kD, aD, cD, vD, Math.max(5, bD / cD), ED), TD && (DD.docView.minWidth = 0, sD |= 16)
          }
          jD > 0 && VD > 0 ? ID = Math.max(jD, VD) : jD < 0 && VD < 0 && (ID = Math.min(jD, VD)), Rc();
          for (let aD of this.viewports) {
            let kD = aD.from == this.viewport.from ? ED : DD.docView.measureVisibleLineHeights(aD);
            this.heightMap = (TD ? zc.empty().applyChanges(this.stateDeco, cD.H.empty, this.heightOracle, [new sa(0, 0, 0, DD.state.doc.length)]) : this.heightMap).updateHeight(mD, 0, TD, new oc(aD.from, kD))
          }
          Jc && (sD |= 2)
        }
        let WD = !this.viewportIsAppropriate(this.viewport, ID) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return WD && (2 & sD && (sD |= this.updateScaler()), this.viewport = this.getViewport(ID, this.scrollTarget), sD |= this.updateForViewport()), (2 & sD || WD) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(TD ? [] : this.lineGaps, DD)), sD |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, DD.docView.enforceCursorAssoc()), sD
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(DD, ED) {
        let aD = .5 - Math.max(-.5, Math.min(.5, DD / 1e3 / 2)),
          cD = this.heightMap,
          mD = this.heightOracle,
          {
            visibleTop: kD,
            visibleBottom: TD
          } = this,
          vD = new mm(cD.lineAt(kD - 1e3 * aD, xc.ByHeight, mD, 0, 0).from, cD.lineAt(TD + 1e3 * (1 - aD), xc.ByHeight, mD, 0, 0).to);
        if (ED) {
          let {
            head: DD
          } = ED.range;
          if (DD < vD.from || DD > vD.to) {
            let aD, kD = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              TD = cD.lineAt(DD, xc.ByPos, mD, 0, 0);
            aD = "center" == ED.y ? (TD.top + TD.bottom) / 2 - kD / 2 : "start" == ED.y || "nearest" == ED.y && DD < vD.from ? TD.top : TD.bottom - kD, vD = new mm(cD.lineAt(aD - 500, xc.ByHeight, mD, 0, 0).from, cD.lineAt(aD + kD + 500, xc.ByHeight, mD, 0, 0).to)
          }
        }
        return vD
      }
      mapViewport(DD, ED) {
        let aD = ED.mapPos(DD.from, -1),
          cD = ED.mapPos(DD.to, 1);
        return new mm(this.heightMap.lineAt(aD, xc.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(cD, xc.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(DD) {
        let {
          from: ED,
          to: aD
        } = DD, cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: mD
        } = this.heightMap.lineAt(ED, xc.ByPos, this.heightOracle, 0, 0), {
          bottom: kD
        } = this.heightMap.lineAt(aD, xc.ByPos, this.heightOracle, 0, 0), {
          visibleTop: TD,
          visibleBottom: vD
        } = this;
        return (0 == ED || mD <= TD - Math.max(10, Math.min(-cD, 250))) && (aD == this.state.doc.length || kD >= vD + Math.max(10, Math.min(cD, 250))) && mD > TD - 2e3 && kD < vD + 2e3
      }
      mapLineGaps(DD, ED) {
        if (!DD.length || ED.empty) return DD;
        let aD = [];
        for (let cD of DD) ED.touchesRange(cD.from, cD.to) || aD.push(new Em(ED.mapPos(cD.from), ED.mapPos(cD.to), cD.size, cD.displaySize));
        return aD
      }
      ensureLineGaps(DD, ED) {
        let aD = this.heightOracle.lineWrapping,
          mD = aD ? 1e4 : 2e3,
          kD = mD >> 1,
          TD = mD << 1;
        if (this.defaultTextDirection != sE.LTR && !aD) return [];
        let vD = [],
          nD = (mD, TD, sD, ID) => {
            if (TD - mD < kD) return;
            let uD = this.state.selection.main,
              yD = [uD.from];
            uD.empty || yD.push(uD.to);
            for (let DD of yD)
              if (DD > mD && DD < TD) return nD(mD, DD - 10, sD, ID), void nD(DD + 10, TD, sD, ID);
            let SD = function(DD, ED) {
              for (let aD of DD)
                if (ED(aD)) return aD;
              return
            }(DD, (DD => DD.from >= sD.from && DD.to <= sD.to && Math.abs(DD.from - mD) < kD && Math.abs(DD.to - TD) < kD && !yD.some((ED => DD.from < ED && DD.to > ED))));
            if (!SD) {
              if (TD < sD.to && ED && aD && ED.YED.some((DD => DD.from <= TD && DD.to >= TD))) {
                let DD = ED.moveToLineBoundary(cD.n.cursor(TD), !1, !0).head;
                DD > mD && (TD = DD)
              }
              let DD = this.gapSize(sD, mD, TD, ID);
              SD = new Em(mD, TD, DD, aD || DD < 2e6 ? DD : 2e6)
            }
            vD.push(SD)
          },
          sD = ED => {
            if (ED.length < TD || ED.type != QD.Text) return;
            let kD = function(DD, ED, aD) {
              let mD = [],
                kD = DD,
                TD = 0;
              cD.z.spans(aD, DD, ED, {
                span() {},
                point(DD, ED) {
                  DD > kD && (mD.push({
                    from: kD,
                    to: DD
                  }), TD += DD - kD), kD = ED
                }
              }, 20), kD < ED && (mD.push({
                from: kD,
                to: ED
              }), TD += ED - kD);
              return {
                total: TD,
                zy: mD
              }
            }(ED.from, ED.to, this.stateDeco);
            if (kD.total < TD) return;
            let vD, sD, ID = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (aD) {
              let DD, aD, cD = mD / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != ID) {
                let mD = Tm(kD, ID),
                  TD = ((this.visibleBottom - this.visibleTop) / 2 + cD) / ED.height;
                DD = mD - TD, aD = mD + TD
              } else DD = (this.visibleTop - ED.top - cD) / ED.height, aD = (this.visibleBottom - ED.top + cD) / ED.height;
              vD = km(kD, DD), sD = km(kD, aD)
            } else {
              let aD = kD.total * this.heightOracle.charWidth,
                cD = mD * this.heightOracle.charWidth,
                TD = 0;
              if (aD > 2e6)
                for (let mD of DD) mD.from >= ED.from && mD.from < ED.to && mD.size != mD.displaySize && mD.from * this.heightOracle.charWidth + TD < this.pixelViewport.left && (TD = mD.size - mD.displaySize);
              let nD, uD, yD = this.pixelViewport.left + TD,
                SD = this.pixelViewport.right + TD;
              if (null != ID) {
                let DD = Tm(kD, ID),
                  ED = ((SD - yD) / 2 + cD) / aD;
                nD = DD - ED, uD = DD + ED
              } else nD = (yD - cD) / aD, uD = (SD + cD) / aD;
              vD = km(kD, nD), sD = km(kD, uD)
            }
            vD > ED.from && nD(ED.from, vD, ED, kD), sD < ED.to && nD(sD, ED.to, ED, kD)
          };
        for (let cD of this.viewportLines) Array.isArray(cD.type) ? cD.type.forEach(sD) : sD(cD);
        return vD
      }
      gapSize(DD, ED, aD, cD) {
        let mD = Tm(cD, aD) - Tm(cD, ED);
        return this.heightOracle.lineWrapping ? DD.height * mD : cD.total * this.heightOracle.charWidth * mD
      }
      updateLineGaps(DD) {
        Em.same(DD, this.lineGaps) || (this.lineGaps = DD, this.lineGapDeco = rD.set(DD.map((DD => DD.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(DD) {
        let ED = this.stateDeco;
        this.lineGaps.length && (ED = ED.concat(this.lineGapDeco));
        let aD = [];
        cD.z.spans(ED, this.viewport.from, this.viewport.to, {
          span(DD, ED) {
            aD.push({
              from: DD,
              to: ED
            })
          },
          point() {}
        }, 20);
        let mD = 0;
        if (aD.length != this.YED.length) mD = 12;
        else
          for (let cD = 0; cD < aD.length && !(8 & mD); cD++) {
            let ED = this.YED[cD],
              kD = aD[cD];
            ED.from == kD.from && ED.to == kD.to || (mD |= 4, DD && DD.mapPos(ED.from, -1) == kD.from && DD.mapPos(ED.to, 1) == kD.to || (mD |= 8))
          }
        return this.YED = aD, mD
      }
      lineBlockAt(DD) {
        return DD >= this.viewport.from && DD <= this.viewport.to && this.viewportLines.find((ED => ED.from <= DD && ED.to >= DD)) || um(this.heightMap.lineAt(DD, xc.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(DD) {
        return DD >= this.viewportLines[0].top && DD <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((ED => ED.top <= DD && ED.bottom >= DD)) || um(this.heightMap.lineAt(this.scaler.fromDOM(DD), xc.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(DD) {
        let ED = this.lineBlockAtHeight(DD + 8);
        return ED.from >= this.viewport.from || this.viewportLines[0].top - DD > 200 ? ED : this.viewportLines[0]
      }
      elementAtHeight(DD) {
        return um(this.heightMap.blockAt(this.scaler.fromDOM(DD), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class mm {
      constructor(DD, ED) {
        this.from = DD, this.to = ED
      }
    }

    function km(DD, ED) {
      let {
        total: aD,
        zy: cD
      } = DD;
      if (ED <= 0) return cD[0].from;
      if (ED >= 1) return cD[cD.length - 1].to;
      let mD = Math.floor(aD * ED);
      for (let kD = 0;; kD++) {
        let {
          from: DD,
          to: ED
        } = cD[kD], aD = ED - DD;
        if (mD <= aD) return DD + mD;
        mD -= aD
      }
    }

    function Tm(DD, ED) {
      let aD = 0;
      for (let {
          from: cD,
          to: mD
        }
        of DD.zy) {
        if (ED <= mD) {
          aD += ED - cD;
          break
        }
        aD += mD - cD
      }
      return aD / DD.total
    }
    const nm = {
      toDOM: DD => DD,
      fromDOM: DD => DD,
      scale: 1,
      eq(DD) {
        return DD == this
      }
    };

    function sm(DD) {
      let ED = DD.facet(Da).filter((DD => "function" != typeof DD)),
        aD = DD.facet(aa).filter((DD => "function" != typeof DD));
      return aD.length && ED.push(cD.z.join(aD)), ED
    }
    class Im {
      constructor(DD, ED, aD) {
        let cD = 0,
          mD = 0,
          kD = 0;
        this.viewports = aD.map((aD => {
          let {
            from: mD,
            to: kD
          } = aD, TD = ED.lineAt(mD, xc.ByPos, DD, 0, 0).top, vD = ED.lineAt(kD, xc.ByPos, DD, 0, 0).bottom;
          return cD += vD - TD, {
            from: mD,
            to: kD,
            top: TD,
            bottom: vD,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - cD) / (ED.height - cD);
        for (let TD of this.viewports) TD.domTop = kD + (TD.top - mD) * this.scale, kD = TD.domBottom = TD.domTop + (TD.bottom - TD.top), mD = TD.bottom
      }
      toDOM(DD) {
        for (let ED = 0, aD = 0, cD = 0;; ED++) {
          let mD = ED < this.viewports.length ? this.viewports[ED] : null;
          if (!mD || DD < mD.top) return cD + (DD - aD) * this.scale;
          if (DD <= mD.bottom) return mD.domTop + (DD - mD.top);
          aD = mD.bottom, cD = mD.domBottom
        }
      }
      fromDOM(DD) {
        for (let ED = 0, aD = 0, cD = 0;; ED++) {
          let mD = ED < this.viewports.length ? this.viewports[ED] : null;
          if (!mD || DD < mD.domTop) return aD + (DD - cD) / this.scale;
          if (DD <= mD.domBottom) return mD.top + (DD - mD.domTop);
          aD = mD.bottom, cD = mD.domBottom
        }
      }
      eq(DD) {
        return DD instanceof Im && (this.scale == DD.scale && this.viewports.length == DD.viewports.length && this.viewports.every(((ED, aD) => ED.from == DD.viewports[aD].from && ED.to == DD.viewports[aD].to)))
      }
    }

    function um(DD, ED) {
      if (1 == ED.scale) return DD;
      let aD = ED.toDOM(DD.top),
        cD = ED.toDOM(DD.bottom);
      return new Lc(DD.from, DD.length, aD, cD - aD, Array.isArray(DD._content) ? DD._content.map((DD => um(DD, ED))) : DD._content)
    }
    const ym = cD.p.define({
        combine: DD => DD.join(" ")
      }),
      Sm = cD.p.define({
        combine: DD => DD.indexOf(!0) > -1
      }),
      Cm = mD.e.newName(),
      Fm = mD.e.newName(),
      jm = mD.e.newName(),
      Vm = {
        "&light": "." + Fm,
        "&dark": "." + jm
      };

    function em(DD, ED, aD) {
      return new mD.e(ED, {
        finish: ED => /&/.test(ED) ? ED.replace(/&\w*/, (ED => {
          if ("&" == ED) return DD;
          if (!aD || !aD[ED]) throw new RangeError(`Unsupported selector: ${ED}`);
          return aD[ED]
        })) : DD + " " + ED
      })
    }
    const bm = em("." + Cm, {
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
      }, Vm),
      Wm = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      wm = AD.ie && AD.ie_version <= 11;
    class Mm {
      constructor(DD) {
        this.view = DD, this.active = !1, this.editContext = null, this.selectionRange = new dD, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = DD.contentDOM, this.observer = new MutationObserver((ED => {
          for (let DD of ED) this.queue.push(DD);
          (AD.ie && AD.ie_version <= 11 || AD.ios && DD.composing) && ED.some((DD => "childList" == DD.type && DD.removedNodes.length || "characterData" == DD.type && DD.oldValue.length > DD.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !AD.android || !1 === DD.constructor.EDIT_CONTEXT || AD.chrome && AD.chrome_version < 126 || (this.editContext = new Nm(DD), DD.state.facet(YE) && (DD.contentDOM.editContext = this.editContext.editContext)), wm && (this.onCharData = DD => {
          this.queue.push({
            target: DD.target,
            type: "characterData",
            oldValue: DD.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.cW = this.cW.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var DD;
          (null === (DD = this.view.docView) || void 0 === DD ? void 0 : DD.lastUpdate) < Date.now() - 75 && this.cW()
        })), this.resizeScroll.observe(DD.scrollDOM)), this.addWindowListeners(this.win = DD.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((DD => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), DD.length > 0 && DD[DD.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((DD => {
          DD.length > 0 && DD[DD.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(DD) {
        this.view.inputState.runHandlers("scroll", DD), this.intersecting && this.view.measure()
      }
      onScroll(DD) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(DD)
      }
      cW() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(DD) {
        ("change" != DD.type && DD.type || DD.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(DD) {
        if (this.gapIntersection && (DD.length != this.gaps.length || this.gaps.some(((ED, aD) => ED != DD[aD])))) {
          this.gapIntersection.disconnect();
          for (let ED of DD) this.gapIntersection.observe(ED);
          this.gaps = DD
        }
      }
      onSelectionChange(DD) {
        let ED = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: aD
        } = this, cD = this.selectionRange;
        if (aD.state.facet(YE) ? aD.root.activeElement != this.dom : !iD(this.dom, cD)) return;
        let mD = cD.anchorNode && aD.docView.tile.nearest(cD.anchorNode);
        mD && mD.isWidget() && mD.widget.ignoreEvent(DD) ? ED || (this.selectionChanged = !1) : (AD.ie && AD.ie_version <= 11 || AD.android && AD.chrome) && !aD.state.selection.main.empty && cD.focusNode && fD(cD.focusNode, cD.focusOffset, cD.anchorNode, cD.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: DD
        } = this, ED = LD(DD.root);
        if (!ED) return !1;
        let aD = AD.safari && 11 == DD.root.nodeType && DD.root.activeElement == this.dom && function(DD, ED) {
          if (ED.getComposedRanges) {
            let aD = ED.getComposedRanges(DD.root)[0];
            if (aD) return Pm(DD, aD)
          }
          let aD = null;

          function cD(DD) {
            DD.preventDefault(), DD.stopImmediatePropagation(), aD = DD.getTargetRanges()[0]
          }
          return DD.contentDOM.addEventListener("beforeinput", cD, !0), DD.dom.ownerDocument.execCommand("indent"), DD.contentDOM.removeEventListener("beforeinput", cD, !0), aD ? Pm(DD, aD) : null
        }(this.view, ED) || ED;
        if (!aD || this.selectionRange.eq(aD)) return !1;
        let cD = iD(this.dom, aD);
        return cD && !this.selectionChanged && DD.inputState.lastFocusTime > Date.now() - 200 && DD.inputState.lastTouchTime < Date.now() - 300 && function(DD, ED) {
          let aD = ED.focusNode,
            cD = ED.focusOffset;
          if (!aD || ED.anchorNode != aD || ED.anchorOffset != cD) return !1;
          for (cD = Math.min(cD, UD(aD));;)
            if (cD) {
              if (1 != aD.nodeType) return !1;
              let DD = aD.childNodes[cD - 1];
              "false" == DD.contentEditable ? cD-- : (aD = DD, cD = UD(aD))
            } else {
              if (aD == DD) return !0;
              cD = lD(aD), aD = aD.parentNode
            }
        }(this.dom, aD) ? (this.view.inputState.lastFocusTime = 0, DD.docView.updateSelection(), !1) : (this.selectionRange.setRange(aD), cD && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(DD, ED) {
        this.selectionRange.set(DD.node, DD.offset, ED.node, ED.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let DD = 0,
          ED = null;
        for (let aD = this.dom; aD;)
          if (1 == aD.nodeType) !ED && DD < this.scrollTargets.length && this.scrollTargets[DD] == aD ? DD++ : ED || (ED = this.scrollTargets.slice(0, DD)), ED && ED.push(aD), aD = aD.assignedSlot || aD.parentNode;
          else {
            if (11 != aD.nodeType) break;
            aD = aD.host
          } if (DD < this.scrollTargets.length && !ED && (ED = this.scrollTargets.slice(0, DD)), ED) {
          for (let DD of this.scrollTargets) DD.removeEventListener("scroll", this.onScroll);
          for (let DD of this.scrollTargets = ED) DD.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(DD) {
        if (!this.active) return DD();
        try {
          return this.stop(), DD()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, Wm), wm && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), wm && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(DD, ED) {
        var aD;
        if (!this.delayedAndroidKey) {
          let DD = () => {
            let DD = this.delayedAndroidKey;
            if (DD) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = DD.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && DD.force && mE(this.dom, DD.key, DD.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(DD)
        }
        this.delayedAndroidKey && "Enter" != DD || (this.delayedAndroidKey = {
          key: DD,
          keyCode: ED,
          force: this.lastChange < Date.now() - 50 || !!(null === (aD = this.delayedAndroidKey) || void 0 === aD ? void 0 : aD.force)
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
        for (let DD of this.observer.takeRecords()) this.queue.push(DD);
        return this.queue
      }
      processRecords() {
        let DD = this.pendingRecords();
        DD.length && (this.queue = []);
        let ED = -1,
          aD = -1,
          cD = !1;
        for (let mD of DD) {
          let DD = this.readMutation(mD);
          DD && (DD.typeOver && (cD = !0), -1 == ED ? ({
            from: ED,
            to: aD
          } = DD) : (ED = Math.min(DD.from, ED), aD = Math.max(DD.to, aD)))
        }
        return {
          from: ED,
          to: aD,
          typeOver: cD
        }
      }
      readChange() {
        let {
          from: DD,
          to: ED,
          typeOver: aD
        } = this.processRecords(), cD = this.selectionChanged && iD(this.dom, this.selectionRange);
        if (DD < 0 && !cD) return null;
        DD > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let mD = new ac(this.view, DD, ED, aD);
        return this.view.docView.domChanged = {
          newSel: mD.newSel ? mD.newSel.main : null
        }, mD
      }
      flush() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        DD && this.readSelectionRange();
        let ED = this.readChange();
        if (!ED) return this.view.requestMeasure(), !1;
        let aD = this.view.state,
          cD = mc(this.view, ED);
        return this.view.state == aD && (ED.domChanged || ED.newSel && !vc(this.view.state.selection, ED.newSel.main)) && this.view.update([]), cD
      }
      readMutation(DD) {
        let ED = this.view.docView.tile.nearest(DD.target);
        if (!ED || ED.isWidget()) return null;
        if (ED.markDirty("attributes" == DD.type), "childList" == DD.type) {
          let aD = Am(ED, DD.previousSibling || DD.target.previousSibling, -1),
            cD = Am(ED, DD.nextSibling || DD.target.nextSibling, 1);
          return {
            from: aD ? ED.posAfter(aD) : ED.posAtStart,
            to: cD ? ED.posBefore(cD) : ED.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == DD.type ? {
          from: ED.posAtStart,
          to: ED.posAtEnd,
          typeOver: DD.target.nodeValue == DD.oldValue
        } : null
      }
      setWindow(DD) {
        DD != this.win && (this.removeWindowListeners(this.win), this.win = DD, this.addWindowListeners(this.win))
      }
      addWindowListeners(DD) {
        DD.addEventListener("resize", this.cW), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : DD.addEventListener("beforeprint", this.onPrint), DD.addEventListener("scroll", this.onScroll), DD.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(DD) {
        DD.removeEventListener("scroll", this.onScroll), DD.removeEventListener("resize", this.cW), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : DD.removeEventListener("beforeprint", this.onPrint), DD.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(DD) {
        this.editContext && (this.editContext.update(DD), DD.startState.facet(YE) != DD.state.facet(YE) && (DD.view.contentDOM.editContext = DD.state.facet(YE) ? this.editContext.editContext : null))
      }
      destroy() {
        var DD, ED, aD;
        this.stop(), null === (DD = this.intersection) || void 0 === DD || DD.disconnect(), null === (ED = this.gapIntersection) || void 0 === ED || ED.disconnect(), null === (aD = this.resizeScroll) || void 0 === aD || aD.disconnect();
        for (let cD of this.scrollTargets) cD.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Am(DD, ED, aD) {
      for (; ED;) {
        let cD = ya.get(ED);
        if (cD && cD.parent == DD) return cD;
        let mD = ED.parentNode;
        ED = mD != DD.dom ? mD : aD > 0 ? ED.nextSibling : ED.previousSibling
      }
      return null
    }

    function Pm(DD, ED) {
      let aD = ED.startContainer,
        cD = ED.startOffset,
        mD = ED.endContainer,
        kD = ED.endOffset,
        TD = DD.docView.domAtPos(DD.state.selection.main.anchor, 1);
      return fD(TD.node, TD.offset, mD, kD) && ([aD, cD, mD, kD] = [mD, kD, aD, cD]), {
        anchorNode: aD,
        anchorOffset: cD,
        focusNode: mD,
        focusOffset: kD
      }
    }
    class Nm {
      constructor(DD) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(DD.state);
        let ED = this.editContext = new window.EditContext({
          text: DD.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, DD.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(DD.state.selection.main.head)
        });
        this.handlers.textupdate = aD => {
          let mD = DD.state.selection.main,
            {
              anchor: kD,
              head: TD
            } = mD,
            vD = this.toEditorPos(aD.updateRangeStart),
            nD = this.toEditorPos(aD.updateRangeEnd);
          DD.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: aD.updateRangeStart,
            editorBase: vD,
            drifted: !1
          });
          let sD = nD - vD > aD.text.length;
          vD == this.from && kD < this.from ? vD = kD : nD == this.to && kD > this.to && (nD = kD);
          let ID = Tc(DD.state.sliceDoc(vD, nD), aD.text, (sD ? mD.from : mD.to) - vD, sD ? "end" : null);
          if (!ID) {
            let ED = cD.n.single(this.toEditorPos(aD.selectionStart), this.toEditorPos(aD.selectionEnd));
            return void(vc(ED, mD) || DD.dispatch({
              selection: ED,
              userEvent: "select"
            }))
          }
          let uD = {
            from: ID.from + vD,
            to: ID.toA + vD,
            insert: cD.H.of(aD.text.slice(ID.from, ID.toB).split("\n"))
          };
          if ((AD.mac || AD.android) && uD.from == TD - 1 && /^\. ?$/.test(aD.text) && "off" == DD.contentDOM.getAttribute("autocorrect") && (uD = {
              from: vD,
              to: nD,
              insert: cD.H.of([aD.text.replace(".", " ")])
            }), this.pendingContextChange = uD, !DD.state.readOnly) {
            let ED = this.to - this.from + (uD.to - uD.from + uD.insert.length);
            kc(DD, uD, cD.n.single(this.toEditorPos(aD.selectionStart, ED), this.toEditorPos(aD.selectionEnd, ED)))
          }
          this.pendingContextChange && (this.revertPending(DD.state), this.setSelection(DD.state)), uD.from < uD.to && !uD.insert.length && DD.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(ED.text.slice(Math.max(0, aD.updateRangeStart - 1), Math.min(ED.text.length, aD.updateRangeStart + 1))) && this.handlers.compositionend(aD)
        }, this.handlers.characterboundsupdate = aD => {
          let cD = [],
            mD = null;
          for (let ED = this.toEditorPos(aD.rangeStart), kD = this.toEditorPos(aD.rangeEnd); ED < kD; ED++) {
            let aD = DD.coordsForChar(ED);
            mD = aD && new DOMRect(aD.left, aD.top, aD.right - aD.left, aD.bottom - aD.top) || mD || new DOMRect, cD.push(mD)
          }
          ED.updateCharacterBounds(aD.rangeStart, cD)
        }, this.handlers.textformatupdate = ED => {
          let aD = [];
          for (let DD of ED.getTextFormats()) {
            let ED = DD.underlineStyle,
              cD = DD.underlineThickness;
            if (!/none/i.test(ED) && !/none/i.test(cD)) {
              let mD = this.toEditorPos(DD.rangeStart),
                kD = this.toEditorPos(DD.rangeEnd);
              if (mD < kD) {
                let DD = `text-decoration: underline ${/^[a-z]/.test(ED)?ED+" ":"Dashed"==ED?"dashed ":"Squiggle"==ED?"wavy ":""}${/thin/i.test(cD)?1:2}px`;
                aD.push(rD.mark({
                  attributes: {
                    style: DD
                  }
                }).range(mD, kD))
              }
            }
          }
          DD.dispatch({
            effects: lE.of(rD.set(aD))
          })
        }, this.handlers.compositionstart = () => {
          DD.inputState.composing < 0 && (DD.inputState.composing = 0, DD.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (DD.inputState.composing = -1, DD.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: ED
            } = this.composing;
            this.composing = null, ED && this.reset(DD.state)
          }
        };
        for (let aD in this.handlers) ED.addEventListener(aD, this.handlers[aD]);
        this.measureReq = {
          read: DD => {
            this.editContext.updateControlBounds(DD.contentDOM.getBoundingClientRect());
            let ED = LD(DD.root);
            ED && ED.rangeCount && this.editContext.updateSelectionBounds(ED.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(DD) {
        let ED = 0,
          aD = !1,
          cD = this.pendingContextChange;
        return DD.changes.iterChanges(((mD, kD, TD, vD, nD) => {
          if (aD) return;
          let sD = nD.length - (kD - mD);
          if (cD && kD >= cD.to) {
            if (cD.from == mD && cD.to == kD && cD.insert.eq(nD)) return cD = this.pendingContextChange = null, ED += sD, void(this.to += sD);
            cD = null, this.revertPending(DD.state)
          }
          if (mD += ED, (kD += ED) <= this.from) this.from += sD, this.to += sD;
          else if (mD < this.to) {
            if (mD < this.from || kD > this.to || this.to - this.from + nD.length > 3e4) return void(aD = !0);
            this.editContext.updateText(this.toContextPos(mD), this.toContextPos(kD), nD.toString()), this.to += sD
          }
          ED += sD
        })), cD && !aD && this.revertPending(DD.state), !aD
      }
      update(DD) {
        let ED = this.pendingContextChange,
          aD = DD.startState.selection.main;
        this.composing && (this.composing.drifted || !DD.changes.touchesRange(aD.from, aD.to) && DD.transactions.some((DD => !DD.isUserEvent("input.type") && DD.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = DD.changes.mapPos(this.composing.editorBase)) : this.applyEdits(DD) && this.rangeIsValid(DD.state) ? (DD.docChanged || DD.selectionSet || ED) && this.setSelection(DD.state) : (this.pendingContextChange = null, this.reset(DD.state)), (DD.geometryChanged || DD.docChanged || DD.selectionSet) && DD.view.requestMeasure(this.measureReq)
      }
      resetRange(DD) {
        let {
          head: ED
        } = DD.selection.main;
        this.from = Math.max(0, ED - 1e4), this.to = Math.min(DD.doc.length, ED + 1e4)
      }
      reset(DD) {
        this.resetRange(DD), this.editContext.updateText(0, this.editContext.text.length, DD.doc.sliceString(this.from, this.to)), this.setSelection(DD)
      }
      revertPending(DD) {
        let ED = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(ED.from), this.toContextPos(ED.from + ED.insert.length), DD.doc.sliceString(ED.from, ED.to))
      }
      setSelection(DD) {
        let {
          main: ED
        } = DD.selection, aD = this.toContextPos(Math.max(this.from, Math.min(this.to, ED.anchor))), cD = this.toContextPos(ED.head);
        this.editContext.selectionStart == aD && this.editContext.selectionEnd == cD || this.editContext.updateSelection(aD, cD)
      }
      rangeIsValid(DD) {
        let {
          head: ED
        } = DD.selection.main;
        return !(this.from > 0 && ED - this.from < 500 || this.to < DD.doc.length && this.to - ED < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        DD = Math.min(DD, ED);
        let aD = this.composing;
        return aD && aD.drifted ? aD.editorBase + (DD - aD.contextBase) : DD + this.from
      }
      toContextPos(DD) {
        let ED = this.composing;
        return ED && ED.drifted ? ED.contextBase + (DD - ED.editorBase) : DD - this.from
      }
      destroy() {
        for (let DD in this.handlers) this.editContext.removeEventListener(DD, this.handlers[DD])
      }
    }
    class Gm {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get YED() {
        return this.viewState.YED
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
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var ED;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), DD.parent && DD.parent.appendChild(this.dom);
        let {
          dispatch: aD
        } = DD;
        this.dispatchTransactions = DD.dispatchTransactions || aD && (DD => DD.forEach((DD => aD(DD, this)))) || (DD => this.update(DD)), this.dispatch = this.dispatch.bind(this), this._root = DD.root || function(DD) {
          for (; DD;) {
            if (DD && (9 == DD.nodeType || 11 == DD.nodeType && DD.host)) return DD;
            DD = DD.assignedSlot || DD.parentNode
          }
          return null
        }(DD.parent) || document, this.viewState = new cm(this, DD.state || cD.o.create(DD)), DD.scrollTo && DD.scrollTo.is(fE) && (this.viewState.scrollTarget = DD.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(pE).map((DD => new ZE(DD)));
        for (let cD of this.plugins) cD.update(this);
        this.observer = new Mm(this), this.inputState = new nc(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Ra(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (ED = document.fonts) || void 0 === ED ? void 0 : ED.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        let mD = 1 == ED.length && ED[0] instanceof cD.J ? ED : 1 == ED.length && Array.isArray(ED[0]) ? ED[0] : [this.state.update(...ED)];
        this.dispatchTransactions(mD, this)
      }
      update(DD) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let ED, aD = !1,
          mD = !1,
          kD = this.state;
        for (let cD of DD) {
          if (cD.startState != kD) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          kD = cD.state
        }
        if (this.destroyed) return void(this.viewState.state = kD);
        let TD = this.hasFocus,
          vD = 0,
          nD = null;
        DD.some((DD => DD.annotation(Hc))) ? (this.inputState.notifiedFocused = TD, vD = 1) : TD != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = TD, nD = Qc(kD, TD), nD || (vD = 1));
        let sD = this.observer.delayedAndroidKey,
          ID = null;
        if (sD ? (this.observer.clearDelayedAndroidKey(), ID = this.observer.readChange(), (ID && !this.state.doc.eq(kD.doc) || !this.state.selection.eq(kD.selection)) && (ID = null)) : this.observer.clear(), kD.facet(cD.o.phrases) != this.state.facet(cD.o.phrases)) return this.setState(kD);
        ED = Ia.create(this, kD, DD), ED.flags |= vD;
        let uD = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let ED of DD) {
            if (uD && (uD = uD.map(ED.changes)), ED.scrollIntoView) {
              let {
                main: DD
              } = ED.state.selection, {
                x: aD,
                y: mD
              } = this.state.facet(Gm.cursorScrollMargin);
              uD = new zE(DD.empty ? DD : cD.n.cursor(DD.head, DD.head > DD.anchor ? -1 : 1), "nearest", "nearest", mD, aD)
            }
            for (let DD of ED.effects) DD.is(fE) && (uD = DD.value.clip(this.state))
          }
          this.viewState.update(ED, uD), this.bidiCache = Hm.update(this.bidiCache, ED.changes), ED.empty || (this.updatePlugins(ED), this.inputState.update(ED)), aD = this.docView.update(ED), this.state.facet(na) != this.styleModules && this.mountStyles(), mD = this.updateAttrs(), this.showAnnouncements(DD), this.docView.updateSelection(aD, DD.some((DD => DD.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (ED.startState.facet(ym) != ED.state.facet(ym) && (this.viewState.mustMeasureContent = !0), (aD || mD || uD || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), aD && this.docViewUpdate(), !ED.empty)
          for (let cD of this.state.facet(BE)) try {
            cD(ED)
          } catch (yD) {
            hE(this.state, yD, "update listener")
          }(nD || ID) && Promise.resolve().then((() => {
            nD && this.state == nD.startState && this.dispatch(nD), ID && !mc(this, ID) && sD.force && mE(this.contentDOM, sD.key, sD.keyCode)
          }))
      }
      setState(DD) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = DD);
        this.updateState = 2;
        let ED = this.hasFocus;
        try {
          for (let DD of this.plugins) DD.destroy(this);
          this.viewState = new cm(this, DD), this.plugins = DD.facet(pE).map((DD => new ZE(DD))), this.pluginMap.clear();
          for (let DD of this.plugins) DD.update(this);
          this.docView.destroy(), this.docView = new Ra(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        ED && this.focus(), this.requestMeasure()
      }
      updatePlugins(DD) {
        let ED = DD.startState.facet(pE),
          aD = DD.state.facet(pE);
        if (ED != aD) {
          let cD = [];
          for (let mD of aD) {
            let aD = ED.indexOf(mD);
            if (aD < 0) cD.push(new ZE(mD));
            else {
              let ED = this.plugins[aD];
              ED.mustUpdate = DD, cD.push(ED)
            }
          }
          for (let ED of this.plugins) ED.mustUpdate != DD && ED.destroy(this);
          this.plugins = cD, this.pluginMap.clear()
        } else
          for (let cD of this.plugins) cD.mustUpdate = DD;
        for (let cD = 0; cD < this.plugins.length; cD++) this.plugins[cD].update(this);
        ED != aD && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let ED of this.plugins) {
          let aD = ED.value;
          if (aD && aD.docViewUpdate) try {
            aD.docViewUpdate(this)
          } catch (DD) {
            hE(this.state, DD, "doc view update listener")
          }
        }
      }
      measure() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, DD && this.observer.forceFlush();
        let ED = null,
          aD = this.viewState.scrollParent,
          cD = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: mD,
            scrollAnchorHeight: kD
          } = this.viewState;
        Math.abs(cD - this.viewState.scrollOffset) > 1 && (kD = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let DD = 0;; DD++) {
            if (kD < 0)
              if (kE(aD || this.win)) mD = -1, kD = this.viewState.heightMap.height;
              else {
                let DD = this.viewState.scrollAnchorAt(cD);
                mD = DD.from, kD = DD.top
              } this.updateState = 1;
            let vD = this.viewState.measure();
            if (!vD && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (DD > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let nD = [];
            4 & vD || ([this.measureRequests, nD] = [nD, this.measureRequests]);
            let sD = nD.map((DD => {
                try {
                  return DD.read(this)
                } catch (ED) {
                  return hE(this.state, ED), Km
                }
              })),
              ID = Ia.create(this, this.state, []),
              uD = !1;
            ID.flags |= vD, ED ? ED.flags |= vD : ED = ID, this.updateState = 2, ID.empty || (this.updatePlugins(ID), this.inputState.update(ID), this.updateAttrs(), uD = this.docView.update(ID), uD && this.docViewUpdate());
            for (let DD = 0; DD < nD.length; DD++)
              if (sD[DD] != Km) try {
                let ED = nD[DD];
                ED.write && ED.write(sD[DD], this)
              } catch (TD) {
                hE(this.state, TD)
              }
            if (uD && this.docView.updateSelection(!0), !ID.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, kD = -1;
                  continue
                } {
                  let DD = ((mD < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(mD).top) - kD) / this.scaleY;
                  if ((DD > 1 || DD < -1) && (aD == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    cD += DD, aD ? aD.scrollTop += DD : this.win.scrollBy(0, DD), kD = -1;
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
        if (ED && !ED.empty)
          for (let vD of this.state.facet(BE)) vD(ED)
      }
      get themeClasses() {
        return Cm + " " + (this.state.facet(Sm) ? jm : Fm) + " " + this.state.facet(ym)
      }
      updateAttrs() {
        let DD = Qm(this, OE, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          ED = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(YE) ? "true" : "false",
            class: "cm-content",
            style: `${AD.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (ED["aria-readonly"] = "true"), Qm(this, dE, ED);
        let aD = this.observer.ignore((() => {
          let aD = tD(this.contentDOM, this.contentAttrs, ED),
            cD = tD(this.dom, this.editorAttrs, DD);
          return aD || cD
        }));
        return this.editorAttrs = DD, this.contentAttrs = ED, aD
      }
      showAnnouncements(DD) {
        let ED = !0;
        for (let aD of DD)
          for (let DD of aD.effects)
            if (DD.is(Gm.announce)) {
              ED && (this.announceDOM.textContent = ""), ED = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = DD.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(na);
        let DD = this.state.facet(Gm.cspNonce);
        mD.e.mount(this.root, this.styleModules.concat(bm).reverse(), DD ? {
          nonce: DD
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(DD) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), DD) {
          if (this.measureRequests.indexOf(DD) > -1) return;
          if (null != DD.key)
            for (let ED = 0; ED < this.measureRequests.length; ED++)
              if (this.measureRequests[ED].key === DD.key) return void(this.measureRequests[ED] = DD);
          this.measureRequests.push(DD)
        }
      }
      plugin(DD) {
        let ED = this.pluginMap.get(DD);
        return (void 0 === ED || ED && ED.plugin != DD) && this.pluginMap.set(DD, ED = this.plugins.find((ED => ED.plugin == DD)) || null), ED && ED.update(this).value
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
      elementAtHeight(DD) {
        return this.readMeasured(), this.viewState.elementAtHeight(DD)
      }
      lineBlockAtHeight(DD) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(DD)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(DD) {
        return this.viewState.lineBlockAt(DD)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(DD, ED, aD) {
        return Ya(this, DD, fa(this, DD, ED, aD))
      }
      moveByGroup(DD, ED) {
        return Ya(this, DD, fa(this, DD, ED, (ED => function(DD, ED, aD) {
          let mD = DD.state.charCategorizer(ED),
            kD = mD(aD);
          return DD => {
            let ED = mD(DD);
            return kD == cD.j.Space && (kD = ED), kD == ED
          }
        }(this, DD.head, ED))))
      }
      visualLineSide(DD, ED) {
        let aD = this.bidiSpans(DD),
          mD = this.textDirectionAt(DD.from),
          kD = aD[ED ? aD.length - 1 : 0];
        return cD.n.cursor(kD.side(ED, mD) + DD.from, kD.forward(!ED, mD) ? 1 : -1)
      }
      moveToLineBoundary(DD, ED) {
        return function(DD, ED, aD, mD) {
          let kD = za(DD, ED.head, ED.assoc || -1),
            TD = mD && kD.type == QD.Text && (DD.lineWrapping || kD.widgetLineBreaks) ? DD.coordsAtPos(ED.assoc < 0 && ED.head > kD.from ? ED.head - 1 : ED.head) : null;
          if (TD) {
            let ED = DD.dom.getBoundingClientRect(),
              mD = DD.textDirectionAt(kD.from),
              vD = DD.posAtCoords({
                x: aD == (mD == sE.LTR) ? ED.right - 1 : ED.left + 1,
                y: (TD.top + TD.bottom) / 2
              });
            if (null != vD) return cD.n.cursor(vD, aD ? -1 : 1)
          }
          return cD.n.cursor(aD ? kD.to : kD.from, aD ? -1 : 1)
        }(this, DD, ED, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(DD, ED, aD) {
        return Ya(this, DD, function(DD, ED, aD, mD) {
          let kD = ED.head,
            TD = aD ? 1 : -1;
          if (kD == (aD ? DD.state.doc.length : 0)) return cD.n.cursor(kD, ED.assoc);
          let vD, nD = ED.goalColumn,
            sD = DD.contentDOM.getBoundingClientRect(),
            ID = DD.coordsAtPos(kD, ED.assoc || ((ED.empty ? aD : ED.head == ED.from) ? 1 : -1)),
            uD = DD.documentTop;
          if (ID) null == nD && (nD = ID.left - sD.left), vD = TD < 0 ? ID.top : ID.bottom;
          else {
            let ED = DD.viewState.lineBlockAt(kD);
            null == nD && (nD = Math.min(sD.right - sD.left, DD.defaultCharacterWidth * (kD - ED.from))), vD = (TD < 0 ? ED.top : ED.bottom) + uD
          }
          let yD = sD.left + nD,
            SD = DD.viewState.heightOracle.textHeight >> 1,
            CD = null !== mD && void 0 !== mD ? mD : SD;
          for (let FD = 0;; FD += SD) {
            let ED = vD + (CD + FD) * TD,
              mD = pa(DD, {
                x: yD,
                y: ED
              }, !1, TD);
            if (aD ? ED > sD.bottom : ED < sD.top) return cD.n.cursor(mD.pos, mD.assoc);
            let kD = DD.coordsAtPos(mD.pos, mD.assoc),
              ID = kD ? (kD.top + kD.bottom) / 2 : 0;
            if (!kD || (aD ? ID > vD : ID < vD)) return cD.n.cursor(mD.pos, mD.assoc, void 0, nD)
          }
        }(this, DD, ED, aD))
      }
      domAtPos(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(DD, ED)
      }
      posAtDOM(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(DD, ED)
      }
      posAtCoords(DD) {
        let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let aD = pa(this, DD, ED);
        return aD && aD.pos
      }
      posAndSideAtCoords(DD) {
        let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), pa(this, DD, ED)
      }
      coordsAtPos(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let aD = this.docView.coordsAt(DD, ED);
        if (!aD || aD.left == aD.right) return aD;
        let cD = this.state.doc.lineAt(DD),
          mD = this.bidiSpans(cD);
        return pD(aD, mD[bE.find(mD, DD - cD.from, -1, ED)].dir == sE.LTR == ED > 0)
      }
      coordsForChar(DD) {
        return this.readMeasured(), this.docView.coordsForChar(DD)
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
      textDirectionAt(DD) {
        return !this.state.facet(LE) || DD < this.viewport.from || DD > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(DD))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(DD) {
        if (DD.length > tm) return NE(DD.length);
        let ED, aD = this.textDirectionAt(DD.from);
        for (let mD of this.bidiCache)
          if (mD.from == DD.from && mD.dir == aD && (mD.fresh || WE(mD.isolates, ED = ka(this, DD)))) return mD.order;
        ED || (ED = ka(this, DD));
        let cD = PE(DD.text, aD, ED);
        return this.bidiCache.push(new Hm(DD.from, DD.to, aD, ED, !0, cD)), cD
      }
      get hasFocus() {
        var DD;
        return (this.dom.ownerDocument.hasFocus() || AD.safari && (null === (DD = this.inputState) || void 0 === DD ? void 0 : DD.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          aE(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(DD) {
        this._root != DD && (this._root = DD, this.observer.setWindow((9 == DD.nodeType ? DD : DD.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let DD of this.plugins) DD.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var aD, mD, kD, TD;
        return fE.of(new zE("number" == typeof DD ? cD.n.cursor(DD) : DD, null !== (aD = ED.y) && void 0 !== aD ? aD : "nearest", null !== (mD = ED.x) && void 0 !== mD ? mD : "nearest", null !== (kD = ED.yMargin) && void 0 !== kD ? kD : 5, null !== (TD = ED.xMargin) && void 0 !== TD ? TD : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: DD,
          scrollLeft: ED
        } = this.scrollDOM, aD = this.viewState.scrollAnchorAt(DD);
        return fE.of(new zE(cD.n.cursor(aD.from), "start", "start", aD.top - DD, ED, !0))
      }
      setTabFocusMode(DD) {
        null == DD ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof DD ? this.inputState.tabFocusMode = DD ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + DD)
      }
      static domEventHandlers(DD) {
        return gE.define((() => ({})), {
          eventHandlers: DD
        })
      }
      static domEventObservers(DD) {
        return gE.define((() => ({})), {
          eventObservers: DD
        })
      }
      static theme(DD, ED) {
        let aD = mD.e.newName(),
          cD = [ym.of(aD), na.of(em(`.${aD}`, DD))];
        return ED && ED.dark && cD.push(Sm.of(!0)), cD
      }
      static baseTheme(DD) {
        return cD.u.lowest(na.of(em("." + Cm, DD, Vm)))
      }
      static findFromDOM(DD) {
        var ED;
        let aD = DD.querySelector(".cm-content"),
          cD = aD && ya.get(aD) || ya.get(DD);
        return (null === (ED = null === cD || void 0 === cD ? void 0 : cD.root) || void 0 === ED ? void 0 : ED.view) || null
      }
    }
    Gm.styleModule = na, Gm.inputHandler = JE, Gm.clipboardInputFilter = XE, Gm.clipboardOutputFilter = oE, Gm.scrollHandler = iE, Gm.focusChangeEffect = RE, Gm.perLineTextDirection = LE, Gm.exceptionSink = qE, Gm.updateListener = BE, Gm.editable = YE, Gm.mouseSelectionStyle = rE, Gm.dragMovesSelection = QE, Gm.clickAddsSelectionRange = HE, Gm.AE = Da, Gm.blockWrappers = Ea, Gm.outerDecorations = aa, Gm.atomicRanges = ca, Gm.bidiIsolatedRanges = ma, Gm.cursorScrollMargin = cD.p.define({
      combine: DD => {
        let ED = 5,
          aD = 5;
        for (let cD of DD) "number" == typeof cD ? ED = aD = cD : ({
          x: ED,
          y: aD
        } = cD);
        return {
          x: ED,
          y: aD
        }
      }
    }), Gm.scrollMargins = Ta, Gm.darkTheme = Sm, Gm.cspNonce = cD.p.define({
      combine: DD => DD.length ? DD[0] : ""
    }), Gm.contentAttributes = dE, Gm.editorAttributes = OE, Gm.lineWrapping = Gm.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Gm.announce = cD.E.define();
    const tm = 4096,
      Km = {};
    class Hm {
      constructor(DD, ED, aD, cD, mD, kD) {
        this.from = DD, this.to = ED, this.dir = aD, this.isolates = cD, this.fresh = mD, this.order = kD
      }
      static update(DD, ED) {
        if (ED.empty && !DD.some((DD => DD.fresh))) return DD;
        let aD = [],
          cD = DD.length ? DD[DD.length - 1].dir : sE.LTR;
        for (let mD = Math.max(0, DD.length - 10); mD < DD.length; mD++) {
          let kD = DD[mD];
          kD.dir != cD || ED.touchesRange(kD.from, kD.to) || aD.push(new Hm(ED.mapPos(kD.from, 1), ED.mapPos(kD.to, -1), kD.dir, kD.isolates, !1, kD.order))
        }
        return aD
      }
    }

    function Qm(DD, ED, aD) {
      for (let cD = DD.state.facet(ED), mD = cD.length - 1; mD >= 0; mD--) {
        let ED = cD[mD],
          kD = "function" == typeof ED ? ED(DD) : ED;
        kD && PD(kD, aD)
      }
      return aD
    }
    const rm = AD.mac ? "mac" : AD.windows ? "win" : AD.linux ? "linux" : "key";

    function qm(DD, ED, aD) {
      return ED.altKey && (DD = "Alt-" + DD), ED.ctrlKey && (DD = "Ctrl-" + DD), ED.metaKey && (DD = "Meta-" + DD), !1 !== aD && ED.shiftKey && (DD = "Shift-" + DD), DD
    }
    const Bm = cD.u.default(Gm.domEventHandlers({
        keydown: (DD, ED) => zm(Xm(ED.state), DD, ED, "editor")
      })),
      Jm = cD.p.define({
        enables: Bm
      }),
      Rm = new WeakMap;

    function Xm(DD) {
      let ED = DD.facet(Jm),
        aD = Rm.get(ED);
      return aD || Rm.set(ED, aD = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rm,
          aD = Object.create(null),
          cD = Object.create(null),
          mD = (DD, ED) => {
            let aD = cD[DD];
            if (null == aD) cD[DD] = ED;
            else if (aD != ED) throw new Error("Key binding " + DD + " is used both as a regular binding and as a multi-stroke prefix")
          },
          kD = (DD, cD, kD, TD, vD) => {
            var nD, sD;
            let ID = aD[DD] || (aD[DD] = Object.create(null)),
              uD = cD.split(/ (?!$)/).map((DD => function(DD, ED) {
                const aD = DD.split(/-(?!$)/);
                let cD, mD, kD, TD, vD = aD[aD.length - 1];
                "Space" == vD && (vD = " ");
                for (let nD = 0; nD < aD.length - 1; ++nD) {
                  const DD = aD[nD];
                  if (/^(cmd|meta|m)$/i.test(DD)) TD = !0;
                  else if (/^a(lt)?$/i.test(DD)) cD = !0;
                  else if (/^(c|ctrl|control)$/i.test(DD)) mD = !0;
                  else if (/^s(hift)?$/i.test(DD)) kD = !0;
                  else {
                    if (!/^mod$/i.test(DD)) throw new Error("Unrecognized modifier name: " + DD);
                    "mac" == ED ? TD = !0 : mD = !0
                  }
                }
                return cD && (vD = "Alt-" + vD), mD && (vD = "Ctrl-" + vD), TD && (vD = "Meta-" + vD), kD && (vD = "Shift-" + vD), vD
              }(DD, ED)));
            for (let ED = 1; ED < uD.length; ED++) {
              let aD = uD.slice(0, ED).join(" ");
              mD(aD, !0), ID[aD] || (ID[aD] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [ED => {
                  let cD = Lm = {
                    view: ED,
                    prefix: aD,
                    scope: DD
                  };
                  return setTimeout((() => {
                    Lm == cD && (Lm = null)
                  }), xm), !0
                }]
              })
            }
            let yD = uD.join(" ");
            mD(yD, !1);
            let SD = ID[yD] || (ID[yD] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (sD = null === (nD = ID._any) || void 0 === nD ? void 0 : nD.run) || void 0 === sD ? void 0 : sD.slice()) || []
            });
            kD && SD.run.push(kD), TD && (SD.preventDefault = !0), vD && (SD.stopPropagation = !0)
          };
        for (let TD of DD) {
          let DD = TD.scope ? TD.scope.split(" ") : ["editor"];
          if (TD.any)
            for (let ED of DD) {
              let DD = aD[ED] || (aD[ED] = Object.create(null));
              DD._any || (DD._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: cD
              } = TD;
              for (let ED in DD) DD[ED].run.push((DD => cD(DD, im)))
            }
          let cD = TD[ED] || TD.key;
          if (cD)
            for (let ED of DD) kD(ED, cD, TD.run, TD.preventDefault, TD.stopPropagation), TD.shift && kD(ED, "Shift-" + cD, TD.shift, TD.preventDefault, TD.stopPropagation)
        }
        return aD
      }(ED.reduce(((DD, ED) => DD.concat(ED)), []))), aD
    }

    function om(DD, ED, aD) {
      return zm(Xm(DD.state), ED, DD, aD)
    }
    let Lm = null;
    const xm = 4e3;
    let im = null;

    function zm(DD, ED, aD, mD) {
      im = ED;
      let sD = function(DD) {
          var ED = !(vD && DD.metaKey && DD.shiftKey && !DD.ctrlKey && !DD.altKey || nD && DD.shiftKey && DD.key && 1 == DD.key.length || "Unidentified" == DD.key) && DD.key || (DD.shiftKey ? TD : kD)[DD.keyCode] || DD.key || "Unidentified";
          return "Esc" == ED && (ED = "Escape"), "Del" == ED && (ED = "Delete"), "Left" == ED && (ED = "ArrowLeft"), "Up" == ED && (ED = "ArrowUp"), "Right" == ED && (ED = "ArrowRight"), "Down" == ED && (ED = "ArrowDown"), ED
        }(ED),
        ID = (0, cD.L)(sD, 0),
        uD = (0, cD.O)(ID) == sD.length && " " != sD,
        yD = "",
        SD = !1,
        CD = !1,
        FD = !1;
      Lm && Lm.view == aD && Lm.scope == mD && (yD = Lm.prefix + " ", Sc.indexOf(ED.keyCode) < 0 && (CD = !0, Lm = null));
      let jD, VD, eD = new Set,
        bD = DD => {
          if (DD) {
            for (let ED of DD.run)
              if (!eD.has(ED) && (eD.add(ED), ED(aD))) return DD.stopPropagation && (FD = !0), !0;
            DD.preventDefault && (DD.stopPropagation && (FD = !0), CD = !0)
          }
          return !1
        },
        WD = DD[mD];
      return WD && (bD(WD[yD + qm(sD, ED, !uD)]) ? SD = !0 : !uD || !(ED.altKey || ED.metaKey || ED.ctrlKey) || AD.windows && ED.ctrlKey && ED.altKey || AD.mac && ED.altKey && !ED.ctrlKey && !ED.metaKey || !(jD = kD[ED.keyCode]) || jD == sD ? uD && ED.shiftKey && bD(WD[yD + qm(sD, ED, !0)]) && (SD = !0) : (bD(WD[yD + qm(jD, ED, !0)]) || ED.shiftKey && (VD = TD[ED.keyCode]) != sD && VD != jD && bD(WD[yD + qm(VD, ED, !1)])) && (SD = !0), !SD && bD(WD._any) && (SD = !0)), CD && (SD = !0), SD && FD && ED.stopPropagation(), im = null, SD
    }
    class fm {
      constructor(DD, ED, aD, cD, mD) {
        this.className = DD, this.left = ED, this.top = aD, this.width = cD, this.height = mD
      }
      draw() {
        let DD = document.createElement("div");
        return DD.className = this.className, this.adjust(DD), DD
      }
      update(DD, ED) {
        return ED.className == this.className && (this.adjust(DD), !0)
      }
      adjust(DD) {
        DD.style.left = this.left + "px", DD.style.top = this.top + "px", null != this.width && (DD.style.width = this.width + "px"), DD.style.height = this.height + "px"
      }
      eq(DD) {
        return this.left == DD.left && this.top == DD.top && this.width == DD.width && this.height == DD.height && this.className == DD.className
      }
      static forRange(DD, ED, aD) {
        if (aD.empty) {
          let cD = DD.coordsAtPos(aD.head, aD.assoc || 1);
          if (!cD) return [];
          let mD = lm(DD);
          return [new fm(ED, cD.left - mD.left, cD.top - mD.top, null, cD.bottom - cD.top)]
        }
        return function(DD, ED, aD) {
          if (aD.to <= DD.viewport.from || aD.from >= DD.viewport.to) return [];
          let cD = Math.max(aD.from, DD.viewport.from),
            mD = Math.min(aD.to, DD.viewport.to),
            kD = DD.textDirection == sE.LTR,
            TD = DD.contentDOM,
            vD = TD.getBoundingClientRect(),
            nD = lm(DD),
            sD = TD.querySelector(".cm-line"),
            ID = sD && window.getComputedStyle(sD),
            uD = vD.left + (ID ? parseInt(ID.paddingLeft) + Math.min(0, parseInt(ID.textIndent)) : 0),
            yD = vD.right - (ID ? parseInt(ID.paddingRight) : 0),
            SD = za(DD, cD, 1),
            CD = za(DD, mD, -1),
            FD = SD.type == QD.Text ? SD : null,
            jD = CD.type == QD.Text ? CD : null;
          FD && (DD.lineWrapping || SD.widgetLineBreaks) && (FD = hm(DD, cD, 1, FD));
          jD && (DD.lineWrapping || CD.widgetLineBreaks) && (jD = hm(DD, mD, -1, jD));
          if (FD && jD && FD.from == jD.from && FD.to == jD.to) return eD(bD(aD.from, aD.to, FD));
          {
            let ED = FD ? bD(aD.from, null, FD) : WD(SD, !1),
              cD = jD ? bD(null, aD.to, jD) : WD(CD, !0),
              mD = [];
            return (FD || SD).to < (jD || CD).from - (FD && jD ? 1 : 0) || SD.widgetLineBreaks > 1 && ED.bottom + DD.defaultLineHeight / 2 < cD.top ? mD.push(VD(uD, ED.bottom, yD, cD.top)) : ED.bottom < cD.top && DD.elementAtHeight((ED.bottom + cD.top) / 2).type == QD.Text && (ED.bottom = cD.top = (ED.bottom + cD.top) / 2), eD(ED).concat(mD).concat(eD(cD))
          }

          function VD(DD, aD, cD, mD) {
            return new fm(ED, DD - nD.left, aD - nD.top, Math.max(0, cD - DD), mD - aD)
          }

          function eD(DD) {
            let {
              top: ED,
              bottom: aD,
              horizontal: cD
            } = DD, mD = [];
            for (let kD = 0; kD < cD.length; kD += 2) mD.push(VD(cD[kD], ED, cD[kD + 1], aD));
            return mD
          }

          function bD(ED, aD, cD) {
            let mD = 1e9,
              TD = -1e9,
              vD = [];

            function nD(ED, aD, nD, sD, ID) {
              let SD = DD.coordsAtPos(ED, ED == cD.to ? -2 : 2),
                CD = DD.coordsAtPos(nD, nD == cD.from ? 2 : -2);
              SD && CD && (mD = Math.min(SD.top, CD.top, mD), TD = Math.max(SD.bottom, CD.bottom, TD), ID == sE.LTR ? vD.push(kD && aD ? uD : SD.left, kD && sD ? yD : CD.right) : vD.push(!kD && sD ? uD : CD.left, !kD && aD ? yD : SD.right))
            }
            let sD = null !== ED && void 0 !== ED ? ED : cD.from,
              ID = null !== aD && void 0 !== aD ? aD : cD.to;
            for (let kD of DD.YED)
              if (kD.to > sD && kD.from < ID)
                for (let cD = Math.max(kD.from, sD), mD = Math.min(kD.to, ID);;) {
                  let kD = DD.state.doc.lineAt(cD);
                  for (let TD of DD.bidiSpans(kD)) {
                    let DD = TD.from + kD.from,
                      vD = TD.to + kD.from;
                    if (DD >= mD) break;
                    vD > cD && nD(Math.max(DD, cD), null == ED && DD <= sD, Math.min(vD, mD), null == aD && vD >= ID, TD.dir)
                  }
                  if (cD = kD.to + 1, cD >= mD) break
                }
            return 0 == vD.length && nD(sD, null == ED, ID, null == aD, DD.textDirection), {
              top: mD,
              bottom: TD,
              horizontal: vD
            }
          }

          function WD(DD, ED) {
            let aD = vD.top + (ED ? DD.top : DD.bottom);
            return {
              top: aD,
              bottom: aD,
              horizontal: []
            }
          }
        }(DD, ED, aD)
      }
    }

    function lm(DD) {
      let ED = DD.scrollDOM.getBoundingClientRect();
      return {
        left: (DD.textDirection == sE.LTR ? ED.left : ED.right - DD.scrollDOM.clientWidth * DD.scaleX) - DD.scrollDOM.scrollLeft * DD.scaleX,
        top: ED.top - DD.scrollDOM.scrollTop * DD.scaleY
      }
    }

    function hm(DD, ED, aD, cD) {
      let mD = DD.coordsAtPos(ED, 2 * aD);
      if (!mD) return cD;
      let kD = DD.dom.getBoundingClientRect(),
        TD = (mD.top + mD.bottom) / 2,
        vD = DD.posAtCoords({
          x: kD.left + 1,
          y: TD
        }),
        nD = DD.posAtCoords({
          x: kD.right - 1,
          y: TD
        });
      return null == vD || null == nD ? cD : {
        from: Math.max(cD.from, Math.min(vD, nD)),
        to: Math.min(cD.to, Math.max(vD, nD))
      }
    }
    class Ym {
      constructor(DD, ED) {
        this.view = DD, this.layer = ED, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = DD.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), ED.above && this.dom.classList.add("cm-layer-above"), ED.class && this.dom.classList.add(ED.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(DD.state), DD.requestMeasure(this.measureReq), ED.mount && ED.mount(this.dom, DD)
      }
      update(DD) {
        DD.startState.facet(Um) != DD.state.facet(Um) && this.setOrder(DD.state), (this.layer.update(DD, this.dom) || DD.geometryChanged) && (this.scale(), DD.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(DD) {
        !1 !== this.layer.updateOnDocViewUpdate && DD.requestMeasure(this.measureReq)
      }
      setOrder(DD) {
        let ED = 0,
          aD = DD.facet(Um);
        for (; ED < aD.length && aD[ED] != this.layer;) ED++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - ED)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: DD,
          scaleY: ED
        } = this.view;
        DD == this.scaleX && ED == this.scaleY || (this.scaleX = DD, this.scaleY = ED, this.dom.style.transform = `scale(${1/DD}, ${1/ED})`)
      }
      draw(DD) {
        if (DD.length != this.drawn.length || DD.some(((DD, ED) => {
            return aD = DD, cD = this.drawn[ED], !(aD.constructor == cD.constructor && aD.eq(cD));
            var aD, cD
          }))) {
          let ED = this.dom.firstChild,
            aD = 0;
          for (let cD of DD) cD.update && ED && cD.constructor && this.drawn[aD].constructor && cD.update(ED, this.drawn[aD]) ? (ED = ED.nextSibling, aD++) : this.dom.insertBefore(cD.draw(), ED);
          for (; ED;) {
            let DD = ED.nextSibling;
            ED.remove(), ED = DD
          }
          this.drawn = DD, AD.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const Um = cD.p.define();

    function pm(DD) {
      return [gE.define((ED => new Ym(ED, DD))), Um.of(DD)]
    }
    const gm = cD.p.define({
      combine: DD => (0, cD.Q)(DD, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (DD, ED) => Math.min(DD, ED),
        drawRangeCursor: (DD, ED) => DD || ED
      })
    });

    function Zm() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [gm.of(DD), dm, Ek, ak, xE.of(!0)]
    }

    function Om(DD) {
      return DD.startState.facet(gm) != DD.state.facet(gm)
    }
    const dm = pm({
      above: !0,
      markers(DD) {
        let {
          state: ED
        } = DD, aD = ED.facet(gm), mD = [];
        for (let kD of ED.selection.zy) {
          let TD = kD == ED.selection.main;
          if (kD.empty || aD.drawRangeCursor && !(TD && AD.ios && aD.iosSelectionHandles)) {
            let ED = TD ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              aD = kD.empty ? kD : cD.n.cursor(kD.head, kD.assoc);
            for (let cD of fm.forRange(DD, ED, aD)) mD.push(cD)
          }
        }
        return mD
      },
      update(DD, ED) {
        DD.transactions.some((DD => DD.selection)) && (ED.style.animationName = "cm-blink" == ED.style.animationName ? "cm-blink2" : "cm-blink");
        let aD = Om(DD);
        return aD && Dk(DD.state, ED), DD.docChanged || DD.selectionSet || aD
      },
      mount(DD, ED) {
        Dk(ED.state, DD)
      },
      class: "cm-cursorLayer"
    });

    function Dk(DD, ED) {
      ED.style.animationDuration = DD.facet(gm).cursorBlinkRate + "ms"
    }
    const Ek = pm({
        above: !1,
        markers(DD) {
          let ED = [],
            {
              main: aD,
              zy: mD
            } = DD.state.selection;
          for (let cD of mD)
            if (!cD.empty)
              for (let aD of fm.forRange(DD, "cm-selectionBackground", cD)) ED.push(aD);
          if (AD.ios && !aD.empty && DD.state.facet(gm).iosSelectionHandles) {
            for (let mD of fm.forRange(DD, "cm-selectionHandle cm-selectionHandle-start", cD.n.cursor(aD.from, 1))) ED.push(mD);
            for (let mD of fm.forRange(DD, "cm-selectionHandle cm-selectionHandle-end", cD.n.cursor(aD.to, 1))) ED.push(mD)
          }
          return ED
        },
        update: (DD, ED) => DD.docChanged || DD.selectionSet || DD.viewportChanged || Om(DD),
        class: "cm-selectionLayer"
      }),
      ak = cD.u.highest(Gm.theme({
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
      ck = cD.E.define({
        map: (DD, ED) => null == DD ? null : ED.mapPos(DD)
      }),
      mk = cD.F.define({
        create: () => null,
        update: (DD, ED) => (null != DD && (DD = ED.changes.mapPos(DD)), ED.effects.reduce(((DD, ED) => ED.is(ck) ? ED.value : DD), DD))
      }),
      kk = gE.fromClass(class {
        constructor(DD) {
          this.view = DD, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(DD) {
          var ED;
          let aD = DD.state.field(mk);
          null == aD ? null != this.cursor && (null === (ED = this.cursor) || void 0 === ED || ED.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (DD.startState.field(mk) != aD || DD.docChanged || DD.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: DD
          } = this, ED = DD.state.field(mk), aD = null != ED && DD.coordsAtPos(ED);
          if (!aD) return null;
          let cD = DD.scrollDOM.getBoundingClientRect();
          return {
            left: aD.left - cD.left + DD.scrollDOM.scrollLeft * DD.scaleX,
            top: aD.top - cD.top + DD.scrollDOM.scrollTop * DD.scaleY,
            height: aD.bottom - aD.top
          }
        }
        drawCursor(DD) {
          if (this.cursor) {
            let {
              scaleX: ED,
              scaleY: aD
            } = this.view;
            DD ? (this.cursor.style.left = DD.left / ED + "px", this.cursor.style.top = DD.top / aD + "px", this.cursor.style.height = DD.height / aD + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(DD) {
          this.view.state.field(mk) != DD && this.view.dispatch({
            effects: ck.of(DD)
          })
        }
      }, {
        eventObservers: {
          dragover(DD) {
            this.setDropPos(this.view.posAtCoords({
              x: DD.clientX,
              y: DD.clientY
            }))
          },
          dragleave(DD) {
            DD.target != this.view.contentDOM && this.view.contentDOM.contains(DD.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function Tk() {
      return [mk, kk]
    }

    function vk(DD, ED, aD, cD, mD) {
      ED.lastIndex = 0;
      for (let kD, TD = DD.iterRange(aD, cD), vD = aD; !TD.next().done; vD += TD.value.length)
        if (!TD.lineBreak)
          for (; kD = ED.exec(TD.value);) mD(vD + kD.index, kD)
    }
    class nk {
      constructor(DD) {
        const {
          regexp: ED,
          decoration: aD,
          decorate: cD,
          boundary: mD,
          maxLength: kD = 1e3
        } = DD;
        if (!ED.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = ED, cD) this.addMatch = (DD, ED, aD, mD) => cD(mD, aD, aD + DD[0].length, DD, ED);
        else if ("function" == typeof aD) this.addMatch = (DD, ED, cD, mD) => {
          let kD = aD(DD, ED, cD);
          kD && mD(cD, cD + DD[0].length, kD)
        };
        else {
          if (!aD) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (DD, ED, cD, mD) => mD(cD, cD + DD[0].length, aD)
        }
        this.boundary = mD, this.maxLength = kD
      }
      createDeco(DD) {
        let ED = new cD.x,
          aD = ED.add.bind(ED);
        for (let {
            from: cD,
            to: mD
          }
          of
          function(DD, ED) {
            let aD = DD.YED;
            if (1 == aD.length && aD[0].from == DD.viewport.from && aD[0].to == DD.viewport.to) return aD;
            let cD = [];
            for (let {
                from: mD,
                to: kD
              }
              of aD) mD = Math.max(DD.state.doc.lineAt(mD).from, mD - ED), kD = Math.min(DD.state.doc.lineAt(kD).to, kD + ED), cD.length && cD[cD.length - 1].to >= mD ? cD[cD.length - 1].to = kD : cD.push({
              from: mD,
              to: kD
            });
            return cD
          }(DD, this.maxLength)) vk(DD.state.doc, this.regexp, cD, mD, ((ED, cD) => this.addMatch(cD, DD, ED, aD)));
        return ED.finish()
      }
      updateDeco(DD, ED) {
        let aD = 1e9,
          cD = -1;
        return DD.docChanged && DD.changes.iterChanges(((ED, mD, kD, TD) => {
          TD >= DD.view.viewport.from && kD <= DD.view.viewport.to && (aD = Math.min(kD, aD), cD = Math.max(TD, cD))
        })), DD.viewportMoved || cD - aD > 1e3 ? this.createDeco(DD.view) : cD > -1 ? this.updateRange(DD.view, ED.map(DD.changes), aD, cD) : ED
      }
      updateRange(DD, ED, aD, cD) {
        for (let mD of DD.YED) {
          let kD = Math.max(mD.from, aD),
            TD = Math.min(mD.to, cD);
          if (TD >= kD) {
            let aD = DD.state.doc.lineAt(kD),
              cD = aD.to < TD ? DD.state.doc.lineAt(TD) : aD,
              vD = Math.max(mD.from, aD.from),
              nD = Math.min(mD.to, cD.to);
            if (this.boundary) {
              for (; kD > aD.from; kD--)
                if (this.boundary.test(aD.text[kD - 1 - aD.from])) {
                  vD = kD;
                  break
                } for (; TD < cD.to; TD++)
                if (this.boundary.test(cD.text[TD - cD.from])) {
                  nD = TD;
                  break
                }
            }
            let sD, ID = [],
              uD = (DD, ED, aD) => ID.push(aD.range(DD, ED));
            if (aD == cD)
              for (this.regexp.lastIndex = vD - aD.from;
                (sD = this.regexp.exec(aD.text)) && sD.index < nD - aD.from;) this.addMatch(sD, DD, sD.index + aD.from, uD);
            else vk(DD.state.doc, this.regexp, vD, nD, ((ED, aD) => this.addMatch(aD, DD, ED, uD)));
            ED = ED.update({
              filterFrom: vD,
              filterTo: nD,
              filter: (DD, ED) => DD < vD || ED > nD,
              add: ID
            })
          }
        }
        return ED
      }
    }
    const sk = null != /x/.unicode ? "gu" : "g",
      Ik = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", sk),
      uk = {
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
    let yk = null;
    const Sk = cD.p.define({
      combine(DD) {
        let ED = (0, cD.Q)(DD, {
          render: null,
          specialChars: Ik,
          addSpecialChars: null
        });
        return (ED.replaceTabs = ! function() {
          var DD;
          if (null == yk && "undefined" != typeof document && document.body) {
            let ED = document.body.style;
            yk = null != (null !== (DD = ED.tabSize) && void 0 !== DD ? DD : ED.MozTabSize)
          }
          return yk || !1
        }()) && (ED.specialChars = new RegExp("\t|" + ED.specialChars.source, sk)), ED.addSpecialChars && (ED.specialChars = new RegExp(ED.specialChars.source + "|" + ED.addSpecialChars.source, sk)), ED
      }
    });

    function Ck() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Sk.of(DD), Fk || (Fk = gE.fromClass(class {
        constructor(DD) {
          this.view = DD, this.AE = rD.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(DD.state.facet(Sk)), this.AE = this.decorator.createDeco(DD)
        }
        makeDecorator(DD) {
          return new nk({
            regexp: DD.specialChars,
            decoration: (ED, aD, mD) => {
              let {
                doc: kD
              } = aD.state, TD = (0, cD.L)(ED[0], 0);
              if (9 == TD) {
                let DD = kD.lineAt(mD),
                  ED = aD.state.tabSize,
                  TD = (0, cD.U)(DD.text, ED, mD - DD.from);
                return rD.replace({
                  widget: new Vk((ED - TD % ED) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[TD] || (this.decorationCache[TD] = rD.replace({
                widget: new jk(DD, TD)
              }))
            },
            boundary: DD.replaceTabs ? void 0 : /[^]/
          })
        }
        update(DD) {
          let ED = DD.state.facet(Sk);
          DD.startState.facet(Sk) != ED ? (this.decorator = this.makeDecorator(ED), this.AE = this.decorator.createDeco(DD.view)) : this.AE = this.decorator.updateDeco(DD, this.AE)
        }
      }, {
        AE: DD => DD.AE
      }))]
    }
    let Fk = null;
    class jk extends HD {
      constructor(DD, ED) {
        super(), this.options = DD, this.code = ED
      }
      eq(DD) {
        return DD.code == this.code
      }
      toDOM(DD) {
        let ED = function(DD) {
            return DD >= 32 ? "\u2022" : 10 == DD ? "\u2424" : String.fromCharCode(9216 + DD)
          }(this.code),
          aD = DD.state.phrase("Control character") + " " + (uk[this.code] || "0x" + this.code.toString(16)),
          cD = this.options.render && this.options.render(this.code, aD, ED);
        if (cD) return cD;
        let mD = document.createElement("span");
        return mD.textContent = ED, mD.title = aD, mD.setAttribute("aria-label", aD), mD.className = "cm-specialChar", mD
      }
      ignoreEvent() {
        return !1
      }
    }
    class Vk extends HD {
      constructor(DD) {
        super(), this.width = DD
      }
      eq(DD) {
        return DD.width == this.width
      }
      toDOM() {
        let DD = document.createElement("span");
        return DD.textContent = "\t", DD.className = "cm-tab", DD.style.width = this.width + "px", DD
      }
      ignoreEvent() {
        return !1
      }
    }

    function ek() {
      return Wk
    }
    const bk = rD.line({
        class: "cm-activeLine"
      }),
      Wk = gE.fromClass(class {
        constructor(DD) {
          this.AE = this.getDeco(DD)
        }
        update(DD) {
          (DD.docChanged || DD.selectionSet) && (this.AE = this.getDeco(DD.view))
        }
        getDeco(DD) {
          let ED = -1,
            aD = [];
          for (let cD of DD.state.selection.zy) {
            let mD = DD.lineBlockAt(cD.head);
            mD.from > ED && (aD.push(bk.range(mD.from)), ED = mD.from)
          }
          return rD.set(aD)
        }
      }, {
        AE: DD => DD.AE
      });
    class wk extends HD {
      constructor(DD) {
        super(), this.content = DD
      }
      toDOM(DD) {
        let ED = document.createElement("span");
        return ED.className = "cm-placeholder", ED.style.pointerEvents = "none", ED.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(DD) : this.content.cloneNode(!0)), ED.setAttribute("aria-hidden", "true"), ED
      }
      coordsAt(DD) {
        let ED = DD.firstChild ? zD(DD.firstChild) : [];
        if (!ED.length) return null;
        let aD = window.getComputedStyle(DD.parentNode),
          cD = pD(ED[0], "rtl" != aD.direction),
          mD = parseInt(aD.lineHeight);
        return cD.bottom - cD.top > 1.5 * mD ? {
          left: cD.left,
          right: cD.right,
          top: cD.top,
          bottom: cD.top + mD
        } : cD
      }
      ignoreEvent() {
        return !1
      }
    }

    function Mk(DD) {
      let ED = gE.fromClass(class {
        constructor(ED) {
          this.view = ED, this.placeholder = DD ? rD.set([rD.widget({
            widget: new wk(DD),
            side: 1
          }).range(0)]) : rD.none
        }
        get AE() {
          return this.view.state.doc.length ? rD.none : this.placeholder
        }
      }, {
        AE: DD => DD.AE
      });
      return "string" == typeof DD ? [ED, Gm.contentAttributes.of({
        "aria-placeholder": DD
      })] : ED
    }
    const Ak = 2e3;

    function Pk(DD, ED) {
      let aD = DD.posAtCoords({
          x: ED.clientX,
          y: ED.clientY
        }, !1),
        mD = DD.state.doc.lineAt(aD),
        kD = aD - mD.from,
        TD = kD > Ak ? -1 : kD == mD.length ? function(DD, ED) {
          let aD = DD.coordsAtPos(DD.viewport.from);
          return aD ? Math.round(Math.abs((aD.left - ED) / DD.defaultCharacterWidth)) : -1
        }(DD, ED.clientX) : (0, cD.U)(mD.text, DD.state.tabSize, aD - mD.from);
      return {
        line: mD.number,
        col: TD,
        off: kD
      }
    }

    function Nk(DD, ED) {
      let aD = Pk(DD, ED),
        mD = DD.state.selection;
      return aD ? {
        update(DD) {
          if (DD.docChanged) {
            let ED = DD.changes.mapPos(DD.startState.doc.line(aD.line).from),
              cD = DD.state.doc.lineAt(ED);
            aD = {
              line: cD.number,
              col: aD.col,
              off: Math.min(aD.off, cD.length)
            }, mD = mD.map(DD.changes)
          }
        },
        get(ED, kD, TD) {
          let vD = Pk(DD, ED);
          if (!vD) return mD;
          let nD = function(DD, ED, aD) {
            let mD = Math.min(ED.line, aD.line),
              kD = Math.max(ED.line, aD.line),
              TD = [];
            if (ED.off > Ak || aD.off > Ak || ED.col < 0 || aD.col < 0) {
              let vD = Math.min(ED.off, aD.off),
                nD = Math.max(ED.off, aD.off);
              for (let ED = mD; ED <= kD; ED++) {
                let aD = DD.doc.line(ED);
                aD.length <= nD && TD.push(cD.n.range(aD.from + vD, aD.to + nD))
              }
            } else {
              let vD = Math.min(ED.col, aD.col),
                nD = Math.max(ED.col, aD.col);
              for (let ED = mD; ED <= kD; ED++) {
                let aD = DD.doc.line(ED),
                  mD = (0, cD._)(aD.text, vD, DD.tabSize, !0);
                if (mD < 0) TD.push(cD.n.cursor(aD.to));
                else {
                  let ED = (0, cD._)(aD.text, nD, DD.tabSize);
                  TD.push(cD.n.range(aD.from + mD, aD.from + ED))
                }
              }
            }
            return TD
          }(DD.state, aD, vD);
          return nD.length ? TD ? cD.n.create(nD.concat(mD.zy)) : cD.n.create(nD) : mD
        }
      } : null
    }

    function Gk(DD) {
      let ED = (null === DD || void 0 === DD ? void 0 : DD.eventFilter) || (DD => DD.altKey && 0 == DD.button);
      return Gm.mouseSelectionStyle.of(((DD, aD) => ED(aD) ? Nk(DD, aD) : null))
    }
    const tk = {
        Alt: [18, DD => !!DD.altKey],
        Control: [17, DD => !!DD.ctrlKey],
        Shift: [16, DD => !!DD.shiftKey],
        Meta: [91, DD => !!DD.metaKey]
      },
      Kk = {
        style: "cursor: crosshair"
      };

    function Hk() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [ED, aD] = tk[DD.key || "Alt"],
        cD = gE.fromClass(class {
          constructor(DD) {
            this.view = DD, this.isDown = !1
          }
          set(DD) {
            this.isDown != DD && (this.isDown = DD, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(DD) {
              this.set(DD.keyCode == ED || aD(DD))
            },
            keyup(DD) {
              DD.keyCode != ED && aD(DD) || this.set(!1)
            },
            mousemove(DD) {
              this.set(aD(DD))
            }
          }
        });
      return [cD, Gm.contentAttributes.of((DD => {
        var ED;
        return (null === (ED = DD.plugin(cD)) || void 0 === ED ? void 0 : ED.isDown) ? Kk : null
      }))]
    }
    const Qk = "-10000px";
    class rk {
      constructor(DD, ED, aD, cD) {
        this.facet = ED, this.createTooltipView = aD, this.removeTooltipView = cD, this.input = DD.state.facet(ED), this.tooltips = this.input.filter((DD => DD));
        let mD = null;
        this.tooltipViews = this.tooltips.map((DD => mD = aD(DD, mD)))
      }
      update(DD, ED) {
        var aD;
        let cD = DD.state.facet(this.facet),
          mD = cD.filter((DD => DD));
        if (cD === this.input) {
          for (let ED of this.tooltipViews) ED.update && ED.update(DD);
          return !1
        }
        let kD = [],
          TD = ED ? [] : null;
        for (let vD = 0; vD < mD.length; vD++) {
          let aD = mD[vD],
            cD = -1;
          if (aD) {
            for (let DD = 0; DD < this.tooltips.length; DD++) {
              let ED = this.tooltips[DD];
              ED && ED.create == aD.create && (cD = DD)
            }
            if (cD < 0) kD[vD] = this.createTooltipView(aD, vD ? kD[vD - 1] : null), TD && (TD[vD] = !!aD.above);
            else {
              let aD = kD[vD] = this.tooltipViews[cD];
              TD && (TD[vD] = ED[cD]), aD.update && aD.update(DD)
            }
          }
        }
        for (let vD of this.tooltipViews) kD.indexOf(vD) < 0 && (this.removeTooltipView(vD), null === (aD = vD.destroy) || void 0 === aD || aD.call(vD));
        return ED && (TD.forEach(((DD, aD) => ED[aD] = DD)), ED.length = TD.length), this.input = cD, this.tooltips = mD, this.tooltipViews = kD, !0
      }
    }

    function qk(DD) {
      let ED = DD.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: ED.clientHeight,
        right: ED.clientWidth
      }
    }
    const Bk = cD.p.define({
        combine: DD => {
          var ED, aD, cD;
          return {
            position: AD.ios ? "absolute" : (null === (ED = DD.find((DD => DD.position))) || void 0 === ED ? void 0 : ED.position) || "fixed",
            parent: (null === (aD = DD.find((DD => DD.parent))) || void 0 === aD ? void 0 : aD.parent) || null,
            tooltipSpace: (null === (cD = DD.find((DD => DD.tooltipSpace))) || void 0 === cD ? void 0 : cD.tooltipSpace) || qk
          }
        }
      }),
      Jk = new WeakMap,
      Rk = gE.fromClass(class {
        constructor(DD) {
          this.view = DD, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let ED = DD.state.facet(Bk);
          this.position = ED.position, this.parent = ED.parent, this.classes = DD.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new rk(DD, ik, ((DD, ED) => this.createTooltip(DD, ED)), (DD => {
            this.resizeObserver && this.resizeObserver.unobserve(DD.dom), DD.dom.remove()
          })), this.above = this.manager.tooltips.map((DD => !!DD.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((DD => {
            Date.now() > this.lastTransaction - 50 && DD.length > 0 && DD[DD.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), DD.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let DD of this.manager.tooltipViews) this.intersectionObserver.observe(DD.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(DD) {
          DD.transactions.length && (this.lastTransaction = Date.now());
          let ED = this.manager.update(DD, this.above);
          ED && this.observeIntersection();
          let aD = ED || DD.geometryChanged,
            cD = DD.state.facet(Bk);
          if (cD.position != this.position && !this.madeAbsolute) {
            this.position = cD.position;
            for (let DD of this.manager.tooltipViews) DD.dom.style.position = this.position;
            aD = !0
          }
          if (cD.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = cD.parent, this.createContainer();
            for (let DD of this.manager.tooltipViews) this.container.appendChild(DD.dom);
            aD = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          aD && this.maybeMeasure()
        }
        createTooltip(DD, ED) {
          let aD = DD.create(this.view),
            cD = ED ? ED.dom : null;
          if (aD.dom.classList.add("cm-tooltip"), DD.arrow && !aD.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let DD = document.createElement("div");
            DD.className = "cm-tooltip-arrow", aD.dom.appendChild(DD)
          }
          return aD.dom.style.position = this.position, aD.dom.style.top = Qk, aD.dom.style.left = "0px", this.container.insertBefore(aD.dom, cD), aD.mount && aD.mount(this.view), this.resizeObserver && this.resizeObserver.observe(aD.dom), aD
        }
        destroy() {
          var DD, ED, aD;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let cD of this.manager.tooltipViews) cD.dom.remove(), null === (DD = cD.destroy) || void 0 === DD || DD.call(cD);
          this.parent && this.container.remove(), null === (ED = this.resizeObserver) || void 0 === ED || ED.disconnect(), null === (aD = this.intersectionObserver) || void 0 === aD || aD.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let DD = 1,
            ED = 1,
            aD = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: DD
            } = this.manager.tooltipViews[0];
            if (AD.safari) {
              let ED = DD.getBoundingClientRect();
              aD = Math.abs(ED.top + 1e4) > 1 || Math.abs(ED.left) > 1
            } else aD = !!DD.offsetParent && DD.offsetParent != this.container.ownerDocument.body
          }
          if (aD || "absolute" == this.position)
            if (this.parent) {
              let aD = this.parent.getBoundingClientRect();
              aD.width && aD.height && (DD = aD.width / this.parent.offsetWidth, ED = aD.height / this.parent.offsetHeight)
            } else({
              scaleX: DD,
              scaleY: ED
            } = this.view.viewState);
          let cD = this.view.scrollDOM.getBoundingClientRect(),
            mD = va(this.view);
          return {
            visible: {
              left: cD.left + mD.left,
              top: cD.top + mD.top,
              right: cD.right - mD.right,
              bottom: cD.bottom - mD.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((DD, ED) => {
              let aD = this.manager.tooltipViews[ED];
              return aD.getCoords ? aD.getCoords(DD.pos) : this.view.coordsAtPos(DD.pos)
            })),
            size: this.manager.tooltipViews.map((DD => {
              let {
                dom: ED
              } = DD;
              return ED.getBoundingClientRect()
            })),
            space: this.view.state.facet(Bk).tooltipSpace(this.view),
            scaleX: DD,
            scaleY: ED,
            makeAbsolute: aD
          }
        }
        writeMeasure(DD) {
          var ED;
          if (DD.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let DD of this.manager.tooltipViews) DD.dom.style.position = "absolute"
          }
          let {
            visible: aD,
            space: cD,
            scaleX: mD,
            scaleY: kD
          } = DD, TD = [];
          for (let vD = 0; vD < this.manager.tooltips.length; vD++) {
            let nD = this.manager.tooltips[vD],
              sD = this.manager.tooltipViews[vD],
              {
                dom: ID
              } = sD,
              uD = DD.pos[vD],
              yD = DD.size[vD];
            if (!uD || !1 !== nD.clip && (uD.bottom <= Math.max(aD.top, cD.top) || uD.top >= Math.min(aD.bottom, cD.bottom) || uD.right < Math.max(aD.left, cD.left) - .1 || uD.left > Math.min(aD.right, cD.right) + .1)) {
              ID.style.top = Qk;
              continue
            }
            let SD = nD.arrow ? sD.dom.querySelector(".cm-tooltip-arrow") : null,
              CD = SD ? 7 : 0,
              FD = yD.right - yD.left,
              jD = null !== (ED = Jk.get(sD)) && void 0 !== ED ? ED : yD.bottom - yD.top,
              VD = sD.offset || xk,
              eD = this.view.textDirection == sE.LTR,
              bD = yD.width > cD.right - cD.left ? eD ? cD.left : cD.right - yD.width : eD ? Math.max(cD.left, Math.min(uD.left - (SD ? 14 : 0) + VD.x, cD.right - FD)) : Math.min(Math.max(cD.left, uD.left - FD + (SD ? 14 : 0) - VD.x), cD.right - FD),
              WD = this.above[vD];
            !nD.strictSide && (WD ? uD.top - jD - CD - VD.y < cD.top : uD.bottom + jD + CD + VD.y > cD.bottom) && WD == cD.bottom - uD.bottom > uD.top - cD.top && (WD = this.above[vD] = !WD);
            let wD = (WD ? uD.top - cD.top : cD.bottom - uD.bottom) - CD;
            if (wD < jD && !1 !== sD.resize) {
              if (wD < this.view.defaultLineHeight) {
                ID.style.top = Qk;
                continue
              }
              Jk.set(sD, jD), ID.style.height = (jD = wD) / kD + "px"
            } else ID.style.height && (ID.style.height = "");
            let MD = WD ? uD.top - jD - CD - VD.y : uD.bottom + CD + VD.y,
              AD = bD + FD;
            if (!0 !== sD.overlap)
              for (let DD of TD) DD.left < AD && DD.right > bD && DD.top < MD + jD && DD.bottom > MD && (MD = WD ? DD.top - jD - 2 - CD : DD.bottom + CD + 2);
            if ("absolute" == this.position ? (ID.style.top = (MD - DD.parent.top) / kD + "px", Xk(ID, (bD - DD.parent.left) / mD)) : (ID.style.top = MD / kD + "px", Xk(ID, bD / mD)), SD) {
              let DD = uD.left + (eD ? VD.x : -VD.x) - (bD + 14 - 7);
              SD.style.left = DD / mD + "px"
            }!0 !== sD.overlap && TD.push({
              left: bD,
              top: MD,
              right: AD,
              bottom: MD + jD
            }), ID.classList.toggle("cm-tooltip-above", WD), ID.classList.toggle("cm-tooltip-below", !WD), sD.positioned && sD.positioned(DD.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let DD of this.manager.tooltipViews) DD.dom.style.top = Qk
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function Xk(DD, ED) {
      let aD = parseInt(DD.style.left, 10);
      (isNaN(aD) || Math.abs(ED - aD) > 1) && (DD.style.left = ED + "px")
    }
    const Lk = Gm.baseTheme({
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
      xk = {
        x: 0,
        y: 0
      },
      ik = cD.p.define({
        enables: [Rk, Lk]
      }),
      zk = cD.p.define({
        combine: DD => DD.reduce(((DD, ED) => DD.concat(ED)), [])
      });
    class fk {
      static create(DD) {
        return new fk(DD)
      }
      constructor(DD) {
        this.view = DD, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new rk(DD, zk, ((DD, ED) => this.createHostedView(DD, ED)), (DD => DD.dom.remove()))
      }
      createHostedView(DD, ED) {
        let aD = DD.create(this.view);
        return aD.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(aD.dom, ED ? ED.dom.nextSibling : this.dom.firstChild), this.mounted && aD.mount && aD.mount(this.view), aD
      }
      mount(DD) {
        for (let ED of this.manager.tooltipViews) ED.mount && ED.mount(DD);
        this.mounted = !0
      }
      positioned(DD) {
        for (let ED of this.manager.tooltipViews) ED.positioned && ED.positioned(DD)
      }
      update(DD) {
        this.manager.update(DD)
      }
      destroy() {
        var DD;
        for (let ED of this.manager.tooltipViews) null === (DD = ED.destroy) || void 0 === DD || DD.call(ED)
      }
      passProp(DD) {
        let ED;
        for (let aD of this.manager.tooltipViews) {
          let cD = aD[DD];
          if (void 0 !== cD)
            if (void 0 === ED) ED = cD;
            else if (ED !== cD) return
        }
        return ED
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
    const lk = ik.compute([zk], (DD => {
      let ED = DD.facet(zk);
      return 0 === ED.length ? null : {
        pos: Math.min(...ED.map((DD => DD.pos))),
        end: Math.max(...ED.map((DD => {
          var ED;
          return null !== (ED = DD.end) && void 0 !== ED ? ED : DD.pos
        }))),
        create: fk.create,
        above: ED[0].above,
        arrow: ED.some((DD => DD.arrow))
      }
    }));
    class hk {
      constructor(DD, ED, aD, cD, mD) {
        this.view = DD, this.source = ED, this.field = aD, this.setHover = cD, this.hoverTime = mD, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: DD.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), DD.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), DD.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let DD = Date.now() - this.lastMove.time;
        DD < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - DD) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: DD,
          lastMove: ED
        } = this, aD = DD.docView.tile.nearest(ED.target);
        if (!aD) return;
        let cD, mD = 1;
        if (aD.isWidget()) cD = aD.posAtStart;
        else {
          if (cD = DD.posAtCoords(ED), null == cD) return;
          let aD = DD.coordsAtPos(cD);
          if (!aD || ED.y < aD.top || ED.y > aD.bottom || ED.x < aD.left - DD.defaultCharacterWidth || ED.x > aD.right + DD.defaultCharacterWidth) return;
          let kD = DD.bidiSpans(DD.state.doc.lineAt(cD)).find((DD => DD.from <= cD && DD.to >= cD)),
            TD = kD && kD.dir == sE.RTL ? -1 : 1;
          mD = ED.x < aD.left ? -TD : TD
        }
        let kD = this.source(DD, cD, mD);
        if (null === kD || void 0 === kD ? void 0 : kD.then) {
          let ED = this.pending = {
            pos: cD
          };
          kD.then((aD => {
            this.pending == ED && (this.pending = null, !aD || Array.isArray(aD) && !aD.length || DD.dispatch({
              effects: this.setHover.of(Array.isArray(aD) ? aD : [aD])
            }))
          }), (ED => hE(DD.state, ED, "hover tooltip")))
        } else !kD || Array.isArray(kD) && !kD.length || DD.dispatch({
          effects: this.setHover.of(Array.isArray(kD) ? kD : [kD])
        })
      }
      get tooltip() {
        let DD = this.view.plugin(Rk),
          ED = DD ? DD.manager.tooltips.findIndex((DD => DD.create == fk.create)) : -1;
        return ED > -1 ? DD.manager.tooltipViews[ED] : null
      }
      mousemove(DD) {
        var ED, aD;
        this.lastMove = {
          x: DD.clientX,
          y: DD.clientY,
          target: DD.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: cD,
          tooltip: mD
        } = this;
        if (cD.length && mD && ! function(DD, ED) {
            let aD, {
              left: cD,
              right: mD,
              top: kD,
              bottom: TD
            } = DD.getBoundingClientRect();
            if (aD = DD.querySelector(".cm-tooltip-arrow")) {
              let DD = aD.getBoundingClientRect();
              kD = Math.min(DD.top, kD), TD = Math.max(DD.bottom, TD)
            }
            return ED.clientX >= cD - Yk && ED.clientX <= mD + Yk && ED.clientY >= kD - Yk && ED.clientY <= TD + Yk
          }(mD.dom, DD) || this.pending) {
          let {
            pos: mD
          } = cD[0] || this.pending, kD = null !== (aD = null === (ED = cD[0]) || void 0 === ED ? void 0 : ED.end) && void 0 !== aD ? aD : mD;
          (mD == kD ? this.view.posAtCoords(this.lastMove) == mD : function(DD, ED, aD, cD, mD) {
            let kD = DD.scrollDOM.getBoundingClientRect(),
              TD = DD.documentTop + DD.documentPadding.top + DD.contentHeight;
            if (kD.left > cD || kD.right < cD || kD.top > mD || Math.min(kD.bottom, TD) < mD) return !1;
            let vD = DD.posAtCoords({
              x: cD,
              y: mD
            }, !1);
            return vD >= ED && vD <= aD
          }(this.view, mD, kD, DD.clientX, DD.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(DD) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: ED
        } = this;
        if (ED.length) {
          let {
            tooltip: ED
          } = this;
          ED && ED.dom.contains(DD.relatedTarget) ? this.watchTooltipLeave(ED.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(DD) {
        let ED = aD => {
          DD.removeEventListener("mouseleave", ED), this.active.length && !this.view.dom.contains(aD.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        DD.addEventListener("mouseleave", ED)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const Yk = 4;

    function Uk(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        aD = cD.E.define(),
        mD = cD.F.define({
          create: () => [],
          update(DD, mD) {
            if (DD.length && (ED.hideOnChange && (mD.docChanged || mD.selection) ? DD = [] : ED.hideOn && (DD = DD.filter((DD => !ED.hideOn(mD, DD)))), mD.docChanged)) {
              let ED = [];
              for (let aD of DD) {
                let DD = mD.changes.mapPos(aD.pos, -1, cD.t.TrackDel);
                if (null != DD) {
                  let cD = Object.assign(Object.create(null), aD);
                  cD.pos = DD, null != cD.end && (cD.end = mD.changes.mapPos(cD.end)), ED.push(cD)
                }
              }
              DD = ED
            }
            for (let ED of mD.effects) ED.is(aD) && (DD = ED.value), ED.is(gk) && (DD = []);
            return DD
          },
          provide: DD => zk.from(DD)
        });
      return {
        active: mD,
        extension: [mD, gE.define((cD => new hk(cD, DD, mD, aD, ED.hoverTime || 300))), lk]
      }
    }

    function pk(DD, ED) {
      let aD = DD.plugin(Rk);
      if (!aD) return null;
      let cD = aD.manager.tooltips.indexOf(ED);
      return cD < 0 ? null : aD.manager.tooltipViews[cD]
    }
    const gk = cD.E.define();
    const Zk = cD.p.define({
      combine(DD) {
        let ED, aD;
        for (let cD of DD) ED = ED || cD.topContainer, aD = aD || cD.bottomContainer;
        return {
          topContainer: ED,
          bottomContainer: aD
        }
      }
    });

    function Ok(DD, ED) {
      let aD = DD.plugin(dk),
        cD = aD ? aD.specs.indexOf(ED) : -1;
      return cD > -1 ? aD.panels[cD] : null
    }
    const dk = gE.fromClass(class {
      constructor(DD) {
        this.input = DD.state.facet(aT), this.specs = this.input.filter((DD => DD)), this.panels = this.specs.map((ED => ED(DD)));
        let ED = DD.state.facet(Zk);
        this.top = new DT(DD, !0, ED.topContainer), this.bottom = new DT(DD, !1, ED.bottomContainer), this.top.sync(this.panels.filter((DD => DD.top))), this.bottom.sync(this.panels.filter((DD => !DD.top)));
        for (let aD of this.panels) aD.dom.classList.add("cm-panel"), aD.mount && aD.mount()
      }
      update(DD) {
        let ED = DD.state.facet(Zk);
        this.top.container != ED.topContainer && (this.top.sync([]), this.top = new DT(DD.view, !0, ED.topContainer)), this.bottom.container != ED.bottomContainer && (this.bottom.sync([]), this.bottom = new DT(DD.view, !1, ED.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let aD = DD.state.facet(aT);
        if (aD != this.input) {
          let ED = aD.filter((DD => DD)),
            cD = [],
            mD = [],
            kD = [],
            TD = [];
          for (let aD of ED) {
            let ED, vD = this.specs.indexOf(aD);
            vD < 0 ? (ED = aD(DD.view), TD.push(ED)) : (ED = this.panels[vD], ED.update && ED.update(DD)), cD.push(ED), (ED.top ? mD : kD).push(ED)
          }
          this.specs = ED, this.panels = cD, this.top.sync(mD), this.bottom.sync(kD);
          for (let DD of TD) DD.dom.classList.add("cm-panel"), DD.mount && DD.mount()
        } else
          for (let cD of this.panels) cD.update && cD.update(DD)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: DD => Gm.scrollMargins.of((ED => {
        let aD = ED.plugin(DD);
        return aD && {
          top: aD.top.scrollMargin(),
          bottom: aD.bottom.scrollMargin()
        }
      }))
    });
    class DT {
      constructor(DD, ED, aD) {
        this.view = DD, this.top = ED, this.container = aD, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(DD) {
        for (let ED of this.panels) ED.destroy && DD.indexOf(ED) < 0 && ED.destroy();
        this.panels = DD, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let DD = this.container || this.view.dom;
          DD.insertBefore(this.dom, this.top ? DD.firstChild : null)
        }
        let DD = this.dom.firstChild;
        for (let ED of this.panels)
          if (ED.dom.parentNode == this.dom) {
            for (; DD != ED.dom;) DD = ET(DD);
            DD = DD.nextSibling
          } else this.dom.insertBefore(ED.dom, DD);
        for (; DD;) DD = ET(DD)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let DD of this.classes.split(" ")) DD && this.container.classList.remove(DD);
          for (let DD of (this.classes = this.view.themeClasses).split(" ")) DD && this.container.classList.add(DD)
        }
      }
    }

    function ET(DD) {
      let ED = DD.nextSibling;
      return DD.remove(), ED
    }
    const aT = cD.p.define({
      enables: dk
    });

    function cT(DD, ED) {
      let aD, mD = new Promise((DD => aD = DD)),
        kD = DD => function(DD, ED, aD) {
          let cD = ED.content ? ED.content(DD, (() => TD(null))) : null;
          if (!cD) {
            if (cD = (0, uD.e)("form"), ED.input) {
              let DD = (0, uD.e)("input", ED.input);
              /^(text|password|number|email|tel|url)$/.test(DD.type) && DD.classList.add("cm-textfield"), DD.name || (DD.name = "input"), cD.appendChild((0, uD.e)("label", (ED.label || "") + ": ", DD))
            } else cD.appendChild(document.createTextNode(ED.label || ""));
            cD.appendChild(document.createTextNode(" ")), cD.appendChild((0, uD.e)("button", {
              class: "cm-button",
              type: "submit"
            }, ED.submitLabel || "OK"))
          }
          let mD = "FORM" == cD.nodeName ? [cD] : cD.querySelectorAll("form");
          for (let vD = 0; vD < mD.length; vD++) {
            let DD = mD[vD];
            DD.addEventListener("keydown", (ED => {
              27 == ED.keyCode ? (ED.preventDefault(), TD(null)) : 13 == ED.keyCode && (ED.preventDefault(), TD(DD))
            })), DD.addEventListener("submit", (ED => {
              ED.preventDefault(), TD(DD)
            }))
          }
          let kD = (0, uD.e)("div", cD, (0, uD.e)("button", {
            onclick: () => TD(null),
            "aria-label": DD.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          ED.class && (kD.className = ED.class);

          function TD(ED) {
            kD.contains(kD.ownerDocument.activeElement) && DD.focus(), aD(ED)
          }
          return kD.classList.add("cm-dialog"), {
            dom: kD,
            top: ED.top,
            mount: () => {
              if (ED.focus) {
                let DD;
                DD = "string" == typeof ED.focus ? cD.querySelector(ED.focus) : cD.querySelector("input") || cD.querySelector("button"), DD && "select" in DD ? DD.select() : DD && "focus" in DD && DD.focus()
              }
            }
          }
        }(DD, ED, aD);
      DD.state.field(mT, !1) ? DD.dispatch({
        effects: kT.of(kD)
      }) : DD.dispatch({
        effects: cD.E.appendConfig.of(mT.init((() => [kD])))
      });
      let TD = TT.of(kD);
      return {
        close: TD,
        result: mD.then((ED => ((DD.win.queueMicrotask || (ED => DD.win.setTimeout(ED, 10)))((() => {
          DD.state.field(mT).indexOf(kD) > -1 && DD.dispatch({
            effects: TD
          })
        })), ED)))
      }
    }
    const mT = cD.F.define({
        create: () => [],
        update(DD, ED) {
          for (let aD of ED.effects) aD.is(kT) ? DD = [aD.value].concat(DD) : aD.is(TT) && (DD = DD.filter((DD => DD != aD.value)));
          return DD
        },
        provide: DD => aT.computeN([DD], (ED => ED.field(DD)))
      }),
      kT = cD.E.define(),
      TT = cD.E.define();
    class vT extends cD.A {
      compare(DD) {
        return this == DD || this.constructor == DD.constructor && this.eq(DD)
      }
      eq(DD) {
        return !1
      }
      destroy(DD) {}
    }
    vT.prototype.elementClass = "", vT.prototype.toDOM = void 0, vT.prototype.mapMode = cD.t.TrackBefore, vT.prototype.startSide = vT.prototype.endSide = -1, vT.prototype.point = !0;
    const nT = cD.p.define(),
      sT = cD.p.define(),
      IT = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => cD.z.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      uT = cD.p.define();

    function yT(DD) {
      return [CT(), uT.of({
        ...IT,
        ...DD
      })]
    }
    const ST = cD.p.define({
      combine: DD => DD.some((DD => DD))
    });

    function CT(DD) {
      let ED = [FT];
      return DD && !1 === DD.fixed && ED.push(ST.of(!0)), ED
    }
    const FT = gE.fromClass(class {
      constructor(DD) {
        this.view = DD, this.domAfter = null, this.prevViewport = DD.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = DD.state.facet(uT).map((ED => new bT(DD, ED))), this.fixed = !DD.state.facet(ST);
        for (let ED of this.gutters) "after" == ED.config.side ? this.getDOMAfter().appendChild(ED.dom) : this.dom.appendChild(ED.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), DD.scrollDOM.insertBefore(this.dom, DD.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(DD) {
        if (this.updateGutters(DD)) {
          let ED = this.prevViewport,
            aD = DD.view.viewport,
            cD = Math.min(ED.to, aD.to) - Math.max(ED.from, aD.from);
          this.syncGutters(cD < .8 * (aD.to - aD.from))
        }
        if (DD.geometryChanged) {
          let DD = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = DD, this.domAfter && (this.domAfter.style.minHeight = DD)
        }
        this.view.state.facet(ST) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = DD.view.viewport
      }
      syncGutters(DD) {
        let ED = this.dom.nextSibling;
        DD && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let aD = cD.z.iter(this.view.state.facet(nT), this.view.viewport.from),
          mD = [],
          kD = this.gutters.map((DD => new eT(DD, this.view.viewport, -this.view.documentPadding.top)));
        for (let cD of this.view.viewportLineBlocks)
          if (mD.length && (mD = []), Array.isArray(cD.type)) {
            let DD = !0;
            for (let ED of cD.type)
              if (ED.type == QD.Text && DD) {
                VT(aD, mD, ED.from);
                for (let DD of kD) DD.line(this.view, ED, mD);
                DD = !1
              } else if (ED.widget)
              for (let DD of kD) DD.widget(this.view, ED)
          } else if (cD.type == QD.Text) {
          VT(aD, mD, cD.from);
          for (let DD of kD) DD.line(this.view, cD, mD)
        } else if (cD.widget)
          for (let DD of kD) DD.widget(this.view, cD);
        for (let cD of kD) cD.finish();
        DD && (this.view.scrollDOM.insertBefore(this.dom, ED), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(DD) {
        let ED = DD.startState.facet(uT),
          aD = DD.state.facet(uT),
          mD = DD.docChanged || DD.heightChanged || DD.viewportChanged || !cD.z.eq(DD.startState.facet(nT), DD.state.facet(nT), DD.view.viewport.from, DD.view.viewport.to);
        if (ED == aD)
          for (let cD of this.gutters) cD.update(DD) && (mD = !0);
        else {
          mD = !0;
          let cD = [];
          for (let mD of aD) {
            let aD = ED.indexOf(mD);
            aD < 0 ? cD.push(new bT(this.view, mD)) : (this.gutters[aD].update(DD), cD.push(this.gutters[aD]))
          }
          for (let DD of this.gutters) DD.dom.remove(), cD.indexOf(DD) < 0 && DD.destroy();
          for (let DD of cD) "after" == DD.config.side ? this.getDOMAfter().appendChild(DD.dom) : this.dom.appendChild(DD.dom);
          this.gutters = cD
        }
        return mD
      }
      destroy() {
        for (let DD of this.gutters) DD.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: DD => Gm.scrollMargins.of((ED => {
        let aD = ED.plugin(DD);
        if (!aD || 0 == aD.gutters.length || !aD.fixed) return null;
        let cD = aD.dom.offsetWidth * ED.scaleX,
          mD = aD.domAfter ? aD.domAfter.offsetWidth * ED.scaleX : 0;
        return ED.textDirection == sE.LTR ? {
          left: cD,
          right: mD
        } : {
          right: cD,
          left: mD
        }
      }))
    });

    function jT(DD) {
      return Array.isArray(DD) ? DD : [DD]
    }

    function VT(DD, ED, aD) {
      for (; DD.value && DD.from <= aD;) DD.from == aD && ED.push(DD.value), DD.next()
    }
    class eT {
      constructor(DD, ED, aD) {
        this.gutter = DD, this.height = aD, this.i = 0, this.cursor = cD.z.iter(DD.markers, ED.from)
      }
      addElement(DD, ED, aD) {
        let {
          gutter: cD
        } = this, mD = (ED.top - this.height) / DD.scaleY, kD = ED.height / DD.scaleY;
        if (this.i == cD.elements.length) {
          let ED = new WT(DD, kD, mD, aD);
          cD.elements.push(ED), cD.dom.appendChild(ED.dom)
        } else cD.elements[this.i].update(DD, kD, mD, aD);
        this.height = ED.bottom, this.i++
      }
      line(DD, ED, aD) {
        let cD = [];
        VT(this.cursor, cD, ED.from), aD.length && (cD = cD.concat(aD));
        let mD = this.gutter.config.lineMarker(DD, ED, cD);
        mD && cD.unshift(mD);
        let kD = this.gutter;
        (0 != cD.length || kD.config.renderEmptyElements) && this.addElement(DD, ED, cD)
      }
      widget(DD, ED) {
        let aD = this.gutter.config.widgetMarker(DD, ED.widget, ED),
          cD = aD ? [aD] : null;
        for (let mD of DD.state.facet(sT)) {
          let aD = mD(DD, ED.widget, ED);
          aD && (cD || (cD = [])).push(aD)
        }
        cD && this.addElement(DD, ED, cD)
      }
      finish() {
        let DD = this.gutter;
        for (; DD.elements.length > this.i;) {
          let ED = DD.elements.pop();
          DD.dom.removeChild(ED.dom), ED.destroy()
        }
      }
    }
    class bT {
      constructor(DD, ED) {
        this.view = DD, this.config = ED, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let aD in ED.domEventHandlers) this.dom.addEventListener(aD, (cD => {
          let mD, kD = cD.target;
          if (kD != this.dom && this.dom.contains(kD)) {
            for (; kD.parentNode != this.dom;) kD = kD.parentNode;
            let DD = kD.getBoundingClientRect();
            mD = (DD.top + DD.bottom) / 2
          } else mD = cD.clientY;
          let TD = DD.lineBlockAtHeight(mD - DD.documentTop);
          ED.domEventHandlers[aD](DD, TD, cD) && cD.preventDefault()
        }));
        this.markers = jT(ED.markers(DD)), ED.initialSpacer && (this.spacer = new WT(DD, 0, 0, [ED.initialSpacer(DD)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(DD) {
        let ED = this.markers;
        if (this.markers = jT(this.config.markers(DD.view)), this.spacer && this.config.updateSpacer) {
          let ED = this.config.updateSpacer(this.spacer.markers[0], DD);
          ED != this.spacer.markers[0] && this.spacer.update(DD.view, 0, 0, [ED])
        }
        let aD = DD.view.viewport;
        return !cD.z.eq(this.markers, ED, aD.from, aD.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(DD)
      }
      destroy() {
        for (let DD of this.elements) DD.destroy()
      }
    }
    class WT {
      constructor(DD, ED, aD, cD) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(DD, ED, aD, cD)
      }
      update(DD, ED, aD, cD) {
        this.height != ED && (this.height = ED, this.dom.style.height = ED + "px"), this.above != aD && (this.dom.style.marginTop = (this.above = aD) ? aD + "px" : ""),
          function(DD, ED) {
            if (DD.length != ED.length) return !1;
            for (let aD = 0; aD < DD.length; aD++)
              if (!DD[aD].compare(ED[aD])) return !1;
            return !0
          }(this.markers, cD) || this.setMarkers(DD, cD)
      }
      setMarkers(DD, ED) {
        let aD = "cm-gutterElement",
          cD = this.dom.firstChild;
        for (let mD = 0, kD = 0;;) {
          let TD = kD,
            vD = mD < ED.length ? ED[mD++] : null,
            nD = !1;
          if (vD) {
            let DD = vD.elementClass;
            DD && (aD += " " + DD);
            for (let ED = kD; ED < this.markers.length; ED++)
              if (this.markers[ED].compare(vD)) {
                TD = ED, nD = !0;
                break
              }
          } else TD = this.markers.length;
          for (; kD < TD;) {
            let DD = this.markers[kD++];
            if (DD.toDOM) {
              DD.destroy(cD);
              let ED = cD.nextSibling;
              cD.remove(), cD = ED
            }
          }
          if (!vD) break;
          vD.toDOM && (nD ? cD = cD.nextSibling : this.dom.insertBefore(vD.toDOM(DD), cD)), nD && kD++
        }
        this.dom.className = aD, this.markers = ED
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const wT = cD.p.define(),
      MT = cD.p.define(),
      AT = cD.p.define({
        combine: DD => (0, cD.Q)(DD, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(DD, ED) {
            let aD = Object.assign({}, DD);
            for (let cD in ED) {
              let DD = aD[cD],
                mD = ED[cD];
              aD[cD] = DD ? (ED, aD, cD) => DD(ED, aD, cD) || mD(ED, aD, cD) : mD
            }
            return aD
          }
        })
      });
    class PT extends vT {
      constructor(DD) {
        super(), this.number = DD
      }
      eq(DD) {
        return this.number == DD.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function NT(DD, ED) {
      return DD.state.facet(AT).formatNumber(ED, DD.state)
    }
    const GT = uT.compute([AT], (DD => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: DD => DD.state.facet(wT),
      lineMarker: (DD, ED, aD) => aD.some((DD => DD.toDOM)) ? null : new PT(NT(DD, DD.state.doc.lineAt(ED.from).number)),
      widgetMarker: (DD, ED, aD) => {
        for (let cD of DD.state.facet(MT)) {
          let mD = cD(DD, ED, aD);
          if (mD) return mD
        }
        return null
      },
      lineMarkerChange: DD => DD.startState.facet(AT) != DD.state.facet(AT),
      initialSpacer: DD => new PT(NT(DD, KT(DD.state.doc.lines))),
      updateSpacer(DD, ED) {
        let aD = NT(ED.view, KT(ED.view.state.doc.lines));
        return aD == DD.number ? DD : new PT(aD)
      },
      domEventHandlers: DD.facet(AT).domEventHandlers,
      side: "before"
    })));

    function tT() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [AT.of(DD), CT(), GT]
    }

    function KT(DD) {
      let ED = 9;
      for (; ED < DD;) ED = 10 * ED + 9;
      return ED
    }
    const HT = new class extends vT {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      QT = nT.compute(["selection"], (DD => {
        let ED = [],
          aD = -1;
        for (let cD of DD.selection.zy) {
          let mD = DD.doc.lineAt(cD.head).from;
          mD > aD && (aD = mD, ED.push(HT.range(mD)))
        }
        return cD.z.of(ED)
      }));

    function rT() {
      return QT
    }
  },
  55549: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      f: () => SD,
      h: () => TD,
      i: () => ID,
      m: () => sD,
      p: () => qD,
      t: () => JD,
      u: () => BD,
      w: () => CD
    });
    const cD = 1024;
    let mD = 0;
    class kD {
      constructor(DD, ED) {
        this.from = DD, this.to = ED
      }
    }
    class TD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = mD++, this.perNode = !!DD.perNode, this.deserialize = DD.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = DD.combine || null
      }
      add(DD) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof DD && (DD = sD.match(DD)), ED => {
          let aD = DD(ED);
          return void 0 === aD ? null : [this, aD]
        }
      }
    }
    TD.closedBy = new TD({
      deserialize: DD => DD.split(" ")
    }), TD.openedBy = new TD({
      deserialize: DD => DD.split(" ")
    }), TD.group = new TD({
      deserialize: DD => DD.split(" ")
    }), TD.isolate = new TD({
      deserialize: DD => {
        if (DD && "rtl" != DD && "ltr" != DD && "auto" != DD) throw new RangeError("Invalid value for isolate: " + DD);
        return DD || "auto"
      }
    }), TD.contextHash = new TD({
      perNode: !0
    }), TD.lookAhead = new TD({
      perNode: !0
    }), TD.mounted = new TD({
      perNode: !0
    });
    class vD {
      constructor(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = DD, this.overlay = ED, this.parser = aD, this.bracketed = cD
      }
      static get(DD) {
        return DD && DD.props && DD.props[TD.mounted.id]
      }
    }
    const nD = Object.create(null);
    class sD {
      constructor(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = DD, this.props = ED, this.id = aD, this.flags = cD
      }
      static define(DD) {
        let ED = DD.props && DD.props.length ? Object.create(null) : nD,
          aD = (DD.top ? 1 : 0) | (DD.skipped ? 2 : 0) | (DD.error ? 4 : 0) | (null == DD.name ? 8 : 0),
          cD = new sD(DD.name || "", ED, DD.id, aD);
        if (DD.props)
          for (let mD of DD.props)
            if (Array.isArray(mD) || (mD = mD(cD)), mD) {
              if (mD[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              ED[mD[0].id] = mD[1]
            } return cD
      }
      prop(DD) {
        return this.props[DD.id]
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
      is(DD) {
        if ("string" == typeof DD) {
          if (this.name == DD) return !0;
          let ED = this.prop(TD.group);
          return !!ED && ED.indexOf(DD) > -1
        }
        return this.id == DD
      }
      static match(DD) {
        let ED = Object.create(null);
        for (let aD in DD)
          for (let cD of aD.split(" ")) ED[cD] = DD[aD];
        return DD => {
          for (let aD = DD.prop(TD.group), cD = -1; cD < (aD ? aD.length : 0); cD++) {
            let mD = ED[cD < 0 ? DD.name : aD[cD]];
            if (mD) return mD
          }
        }
      }
    }
    sD.none = new sD("", Object.create(null), 0, 8);
    class ID {
      constructor(DD) {
        this.types = DD;
        for (let ED = 0; ED < DD.length; ED++)
          if (DD[ED].id != ED) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let DD = [];
        for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        for (let mD of this.types) {
          let ED = null;
          for (let DD of aD) {
            let aD = DD(mD);
            if (aD) {
              ED || (ED = Object.assign({}, mD.props));
              let DD = aD[1],
                cD = aD[0];
              cD.combine && cD.id in ED && (DD = cD.combine(ED[cD.id], DD)), ED[cD.id] = DD
            }
          }
          DD.push(ED ? new sD(mD.name, ED, mD.id, mD.flags) : mD)
        }
        return new ID(DD)
      }
    }
    const uD = new WeakMap,
      yD = new WeakMap;
    var SD;
    ! function(DD) {
      DD[DD.ExcludeBuffers = 1] = "ExcludeBuffers", DD[DD.IncludeAnonymous = 2] = "IncludeAnonymous", DD[DD.IgnoreMounts = 4] = "IgnoreMounts", DD[DD.IgnoreOverlays = 8] = "IgnoreOverlays", DD[DD.EnterBracketed = 16] = "EnterBracketed"
    }(SD || (SD = {}));
    class CD {
      constructor(DD, ED, aD, cD, mD) {
        if (this.type = DD, this.children = ED, this.positions = aD, this.length = cD, this.props = null, mD && mD.length) {
          this.props = Object.create(null);
          for (let [DD, ED] of mD) this.props["number" == typeof DD ? DD : DD.id] = ED
        }
      }
      toString() {
        let DD = vD.get(this);
        if (DD && !DD.overlay) return DD.tree.toString();
        let ED = "";
        for (let aD of this.children) {
          let DD = aD.toString();
          DD && (ED && (ED += ","), ED += DD)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (ED.length ? "(" + ED + ")" : "") : ED
      }
      cursor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new tD(this.topNode, DD)
      }
      cursorAt(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aD = uD.get(this) || this.topNode,
          cD = new tD(aD);
        return cD.moveTo(DD, ED), uD.set(this, cD._tree), cD
      }
      get topNode() {
        return new WD(this, 0, 0, null)
      }
      resolve(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aD = eD(uD.get(this) || this.topNode, DD, ED, !1);
        return uD.set(this, aD), aD
      }
      resolveInner(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          aD = eD(yD.get(this) || this.topNode, DD, ED, !0);
        return yD.set(this, aD), aD
      }
      resolveStack(DD) {
        return function(DD, ED, aD) {
          let cD = DD.resolveInner(ED, aD),
            mD = null;
          for (let kD = cD instanceof WD ? cD : cD.context.parent; kD; kD = kD.parent)
            if (kD.index < 0) {
              let DD = kD.parent;
              (mD || (mD = [cD])).push(DD.resolve(ED, aD)), kD = DD
            } else {
              let DD = vD.get(kD.tree);
              if (DD && DD.overlay && DD.overlay[0].from <= ED && DD.overlay[DD.overlay.length - 1].to >= ED) {
                let TD = new WD(DD.tree, DD.overlay[0].from + kD.from, -1, kD);
                (mD || (mD = [cD])).push(eD(TD, ED, aD, !1))
              }
            } return mD ? ND(mD) : cD
        }(this, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(DD) {
        let {
          enter: ED,
          leave: aD,
          from: cD = 0,
          to: mD = this.length
        } = DD, kD = DD.mode || 0, TD = (kD & SD.IncludeAnonymous) > 0;
        for (let vD = this.cursor(kD | SD.IncludeAnonymous);;) {
          let DD = !1;
          if (vD.from <= mD && vD.to >= cD && (!TD && vD.type.isAnonymous || !1 !== ED(vD))) {
            if (vD.firstChild()) continue;
            DD = !0
          }
          for (; DD && aD && (TD || !vD.type.isAnonymous) && aD(vD), !vD.nextSibling();) {
            if (!vD.parent()) return;
            DD = !0
          }
        }
      }
      prop(DD) {
        return DD.perNode ? this.props ? this.props[DD.id] : void 0 : this.type.prop(DD)
      }
      get propValues() {
        let DD = [];
        if (this.props)
          for (let ED in this.props) DD.push([+ED, this.props[ED]]);
        return DD
      }
      balance() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : rD(sD.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((DD, ED, aD) => new CD(this.type, DD, ED, aD, this.propValues)), DD.makeTree || ((DD, ED, aD) => new CD(sD.none, DD, ED, aD)))
      }
      static build(DD) {
        return function(DD) {
          var ED;
          let {
            buffer: aD,
            nodeSet: mD,
            maxBufferLength: kD = cD,
            reused: vD = [],
            minRepeatType: nD = mD.types.length
          } = DD, sD = Array.isArray(aD) ? new FD(aD, aD.length) : aD, ID = mD.types, uD = 0, yD = 0;

          function SD(DD, ED, aD, cD, TD, CD) {
            let {
              id: FD,
              start: AD,
              end: PD,
              size: ND
            } = sD, GD = yD, tD = uD;
            if (ND < 0) {
              if (sD.next(), -1 == ND) {
                let ED = vD[FD];
                return aD.push(ED), void cD.push(AD - DD)
              }
              if (-3 == ND) return void(uD = FD);
              if (-4 == ND) return void(yD = FD);
              throw new RangeError(`Unrecognized record size: ${ND}`)
            }
            let KD, HD, QD = ID[FD],
              qD = AD - DD;
            if (PD - AD <= kD && (HD = wD(sD.pos - ED, TD))) {
              let ED = new Uint16Array(HD.size - HD.skip),
                aD = sD.pos - HD.size,
                cD = ED.length;
              for (; sD.pos > aD;) cD = MD(HD.start, ED, cD);
              KD = new jD(ED, PD - HD.start, mD), qD = HD.start - DD
            } else {
              let DD = sD.pos - ND;
              sD.next();
              let ED = [],
                aD = [],
                cD = FD >= nD ? FD : -1,
                mD = 0,
                TD = PD;
              for (; sD.pos > DD;) cD >= 0 && sD.id == cD && sD.size >= 0 ? (sD.end <= TD - kD && (bD(ED, aD, AD, mD, sD.end, TD, cD, GD, tD), mD = ED.length, TD = sD.end), sD.next()) : CD > 2500 ? VD(AD, DD, ED, aD) : SD(AD, DD, ED, aD, cD, CD + 1);
              if (cD >= 0 && mD > 0 && mD < ED.length && bD(ED, aD, AD, mD, AD, TD, cD, GD, tD), ED.reverse(), aD.reverse(), cD > -1 && mD > 0) {
                let DD = eD(QD, tD);
                KD = rD(QD, ED, aD, 0, ED.length, 0, PD - AD, DD, DD)
              } else KD = WD(QD, ED, aD, PD - AD, GD - PD, tD)
            }
            aD.push(KD), cD.push(qD)
          }

          function VD(DD, ED, aD, cD) {
            let TD = [],
              vD = 0,
              nD = -1;
            for (; sD.pos > ED;) {
              let {
                id: DD,
                start: ED,
                end: aD,
                size: cD
              } = sD;
              if (cD > 4) sD.next();
              else {
                if (nD > -1 && ED < nD) break;
                nD < 0 && (nD = aD - kD), TD.push(DD, ED, aD), vD++, sD.next()
              }
            }
            if (vD) {
              let ED = new Uint16Array(4 * vD),
                kD = TD[TD.length - 2];
              for (let DD = TD.length - 3, aD = 0; DD >= 0; DD -= 3) ED[aD++] = TD[DD], ED[aD++] = TD[DD + 1] - kD, ED[aD++] = TD[DD + 2] - kD, ED[aD++] = aD;
              aD.push(new jD(ED, TD[2] - kD, mD)), cD.push(kD - DD)
            }
          }

          function eD(DD, ED) {
            return (aD, cD, mD) => {
              let kD, vD, nD = 0,
                sD = aD.length - 1;
              if (sD >= 0 && (kD = aD[sD]) instanceof CD) {
                if (!sD && kD.type == DD && kD.length == mD) return kD;
                (vD = kD.prop(TD.lookAhead)) && (nD = cD[sD] + kD.length + vD)
              }
              return WD(DD, aD, cD, mD, nD, ED)
            }
          }

          function bD(DD, ED, aD, cD, kD, TD, vD, nD, sD) {
            let ID = [],
              uD = [];
            for (; DD.length > cD;) ID.push(DD.pop()), uD.push(ED.pop() + aD - kD);
            DD.push(WD(mD.types[vD], ID, uD, TD - kD, nD - TD, sD)), ED.push(kD - aD)
          }

          function WD(DD, ED, aD, cD, mD, kD, vD) {
            if (kD) {
              let DD = [TD.contextHash, kD];
              vD = vD ? [DD].concat(vD) : [DD]
            }
            if (mD > 25) {
              let DD = [TD.lookAhead, mD];
              vD = vD ? [DD].concat(vD) : [DD]
            }
            return new CD(DD, ED, aD, cD, vD)
          }

          function wD(DD, ED) {
            let aD = sD.fork(),
              cD = 0,
              mD = 0,
              TD = 0,
              vD = aD.end - kD,
              ID = {
                size: 0,
                start: 0,
                skip: 0
              };
            DD: for (let kD = aD.pos - DD; aD.pos > kD;) {
              let DD = aD.size;
              if (aD.id == ED && DD >= 0) {
                ID.size = cD, ID.start = mD, ID.skip = TD, TD += 4, cD += 4, aD.next();
                continue
              }
              let sD = aD.pos - DD;
              if (DD < 0 || sD < kD || aD.start < vD) break;
              let uD = aD.id >= nD ? 4 : 0,
                yD = aD.start;
              for (aD.next(); aD.pos > sD;) {
                if (aD.size < 0) {
                  if (-3 != aD.size && -4 != aD.size) break DD;
                  uD += 4
                } else aD.id >= nD && (uD += 4);
                aD.next()
              }
              mD = yD, cD += DD, TD += uD
            }
            return (ED < 0 || cD == DD) && (ID.size = cD, ID.start = mD, ID.skip = TD), ID.size > 4 ? ID : void 0
          }

          function MD(DD, ED, aD) {
            let {
              id: cD,
              start: mD,
              end: kD,
              size: TD
            } = sD;
            if (sD.next(), TD >= 0 && cD < nD) {
              let vD = aD;
              if (TD > 4) {
                let cD = sD.pos - (TD - 4);
                for (; sD.pos > cD;) aD = MD(DD, ED, aD)
              }
              ED[--aD] = vD, ED[--aD] = kD - DD, ED[--aD] = mD - DD, ED[--aD] = cD
            } else - 3 == TD ? uD = cD : -4 == TD && (yD = cD);
            return aD
          }
          let AD = [],
            PD = [];
          for (; sD.pos > 0;) SD(DD.start || 0, DD.bufferStart || 0, AD, PD, -1, 0);
          let ND = null !== (ED = DD.length) && void 0 !== ED ? ED : AD.length ? PD[0] + AD[0].length : 0;
          return new CD(ID[DD.topID], AD.reverse(), PD.reverse(), ND)
        }(DD)
      }
    }
    CD.empty = new CD(sD.none, [], [], 0);
    class FD {
      constructor(DD, ED) {
        this.buffer = DD, this.index = ED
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
        return new FD(this.buffer, this.index)
      }
    }
    class jD {
      constructor(DD, ED, aD) {
        this.buffer = DD, this.length = ED, this.set = aD
      }
      get type() {
        return sD.none
      }
      toString() {
        let DD = [];
        for (let ED = 0; ED < this.buffer.length;) DD.push(this.childString(ED)), ED = this.buffer[ED + 3];
        return DD.join(",")
      }
      childString(DD) {
        let ED = this.buffer[DD],
          aD = this.buffer[DD + 3],
          cD = this.set.types[ED],
          mD = cD.name;
        if (/\W/.test(mD) && !cD.isError && (mD = JSON.stringify(mD)), aD == (DD += 4)) return mD;
        let kD = [];
        for (; DD < aD;) kD.push(this.childString(DD)), DD = this.buffer[DD + 3];
        return mD + "(" + kD.join(",") + ")"
      }
      findChild(DD, ED, aD, cD, mD) {
        let {
          buffer: kD
        } = this, TD = -1;
        for (let vD = DD; vD != ED && !(VD(mD, cD, kD[vD + 1], kD[vD + 2]) && (TD = vD, aD > 0)); vD = kD[vD + 3]);
        return TD
      }
      slice(DD, ED, aD) {
        let cD = this.buffer,
          mD = new Uint16Array(ED - DD),
          kD = 0;
        for (let TD = DD, vD = 0; TD < ED;) {
          mD[vD++] = cD[TD++], mD[vD++] = cD[TD++] - aD;
          let ED = mD[vD++] = cD[TD++] - aD;
          mD[vD++] = cD[TD++] - DD, kD = Math.max(kD, ED)
        }
        return new jD(mD, kD, this.set)
      }
    }

    function VD(DD, ED, aD, cD) {
      switch (DD) {
        case -2:
          return aD < ED;
        case -1:
          return cD >= ED && aD < ED;
        case 0:
          return aD < ED && cD > ED;
        case 1:
          return aD <= ED && cD > ED;
        case 2:
          return cD > ED;
        case 4:
          return !0
      }
    }

    function eD(DD, ED, aD, cD) {
      for (var mD; DD.from == DD.to || (aD < 1 ? DD.from >= ED : DD.from > ED) || (aD > -1 ? DD.to <= ED : DD.to < ED);) {
        let ED = !cD && DD instanceof WD && DD.index < 0 ? null : DD.parent;
        if (!ED) return DD;
        DD = ED
      }
      let kD = cD ? 0 : SD.IgnoreOverlays;
      if (cD)
        for (let TD = DD, vD = TD.parent; vD; TD = vD, vD = TD.parent) TD instanceof WD && TD.index < 0 && (null === (mD = vD.enter(ED, aD, kD)) || void 0 === mD ? void 0 : mD.from) != TD.from && (DD = vD);
      for (;;) {
        let cD = DD.enter(ED, aD, kD);
        if (!cD) return DD;
        DD = cD
      }
    }
    class bD {
      cursor() {
        return new tD(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(DD) {
        let ED = wD(this, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return ED.length ? ED[0] : null
      }
      getChildren(DD) {
        return wD(this, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(DD) {
        return eD(this, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(DD) {
        return eD(this, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(DD) {
        return MD(this.parent, DD)
      }
      enterUnfinishedNodesBefore(DD) {
        let ED = this.childBefore(DD),
          aD = this;
        for (; ED;) {
          let DD = ED.lastChild;
          if (!DD || DD.to != ED.to) break;
          DD.type.isError && DD.from == DD.to ? (aD = ED, ED = DD.prevSibling) : ED = DD
        }
        return aD
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class WD extends bD {
      constructor(DD, ED, aD, cD) {
        super(), this._tree = DD, this.from = ED, this.index = aD, this._parent = cD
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
      nextChild(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let kD = this;;) {
          for (let {
              children: TD,
              positions: nD
            } = kD._tree, sD = ED > 0 ? TD.length : -1; DD != sD; DD += ED) {
            let sD, ID = TD[DD],
              uD = nD[DD] + kD.from;
            if (mD & SD.EnterBracketed && ID instanceof CD && (sD = vD.get(ID)) && !sD.overlay && sD.bracketed && aD >= uD && aD <= uD + ID.length || VD(cD, aD, uD, uD + ID.length))
              if (ID instanceof jD) {
                if (mD & SD.ExcludeBuffers) continue;
                let TD = ID.findChild(0, ID.buffer.length, ED, aD - uD, cD);
                if (TD > -1) return new PD(new AD(kD, ID, DD, uD), null, TD)
              } else if (mD & SD.IncludeAnonymous || !ID.type.isAnonymous || KD(ID)) {
              let TD;
              if (!(mD & SD.IgnoreMounts) && (TD = vD.get(ID)) && !TD.overlay) return new WD(TD.tree, uD, DD, kD);
              let nD = new WD(ID, uD, DD, kD);
              return mD & SD.IncludeAnonymous || !nD.type.isAnonymous ? nD : nD.nextChild(ED < 0 ? ID.children.length - 1 : 0, ED, aD, cD, mD)
            }
          }
          if (mD & SD.IncludeAnonymous || !kD.type.isAnonymous) return null;
          if (DD = kD.index >= 0 ? kD.index + ED : ED < 0 ? -1 : kD._parent._tree.children.length, kD = kD._parent, !kD) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(DD) {
        return this.nextChild(0, 1, DD, 2)
      }
      childBefore(DD) {
        return this.nextChild(this._tree.children.length - 1, -1, DD, -2)
      }
      prop(DD) {
        return this._tree.prop(DD)
      }
      enter(DD, ED) {
        let aD, cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(cD & SD.IgnoreOverlays) && (aD = vD.get(this._tree)) && aD.overlay) {
          let mD = DD - this.from,
            kD = cD & SD.EnterBracketed && aD.bracketed;
          for (let {
              from: DD,
              to: cD
            }
            of aD.overlay)
            if ((ED > 0 || kD ? DD <= mD : DD < mD) && (ED < 0 || kD ? cD >= mD : cD > mD)) return new WD(aD.tree, aD.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, DD, ED, cD)
      }
      nextSignificantParent() {
        let DD = this;
        for (; DD.type.isAnonymous && DD._parent;) DD = DD._parent;
        return DD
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

    function wD(DD, ED, aD, cD) {
      let mD = DD.cursor(),
        kD = [];
      if (!mD.firstChild()) return kD;
      if (null != aD)
        for (let TD = !1; !TD;)
          if (TD = mD.type.is(aD), !mD.nextSibling()) return kD;
      for (;;) {
        if (null != cD && mD.type.is(cD)) return kD;
        if (mD.type.is(ED) && kD.push(mD.node), !mD.nextSibling()) return null == cD ? kD : []
      }
    }

    function MD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ED.length - 1;
      for (let cD = DD; aD >= 0; cD = cD.parent) {
        if (!cD) return !1;
        if (!cD.type.isAnonymous) {
          if (ED[aD] && ED[aD] != cD.name) return !1;
          aD--
        }
      }
      return !0
    }
    class AD {
      constructor(DD, ED, aD, cD) {
        this.parent = DD, this.buffer = ED, this.index = aD, this.start = cD
      }
    }
    class PD extends bD {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(DD, ED, aD) {
        super(), this.context = DD, this._parent = ED, this.index = aD, this.type = DD.buffer.set.types[DD.buffer.buffer[aD]]
      }
      child(DD, ED, aD) {
        let {
          buffer: cD
        } = this.context, mD = cD.findChild(this.index + 4, cD.buffer[this.index + 3], DD, ED - this.context.start, aD);
        return mD < 0 ? null : new PD(this.context, this, mD)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(DD) {
        return this.child(1, DD, 2)
      }
      childBefore(DD) {
        return this.child(-1, DD, -2)
      }
      prop(DD) {
        return this.type.prop(DD)
      }
      enter(DD, ED) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & SD.ExcludeBuffers) return null;
        let {
          buffer: aD
        } = this.context, cD = aD.findChild(this.index + 4, aD.buffer[this.index + 3], ED > 0 ? 1 : -1, DD - this.context.start, ED);
        return cD < 0 ? null : new PD(this.context, this, cD)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(DD) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + DD, DD, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: DD
        } = this.context, ED = DD.buffer[this.index + 3];
        return ED < (this._parent ? DD.buffer[this._parent.index + 3] : DD.buffer.length) ? new PD(this.context, this._parent, ED) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: DD
        } = this.context, ED = this._parent ? this._parent.index + 4 : 0;
        return this.index == ED ? this.externalSibling(-1) : new PD(this.context, this._parent, DD.findChild(ED, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let DD = [],
          ED = [],
          {
            buffer: aD
          } = this.context,
          cD = this.index + 4,
          mD = aD.buffer[this.index + 3];
        if (mD > cD) {
          let kD = aD.buffer[this.index + 1];
          DD.push(aD.slice(cD, mD, kD)), ED.push(0)
        }
        return new CD(this.type, DD, ED, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function ND(DD) {
      if (!DD.length) return null;
      let ED = 0,
        aD = DD[0];
      for (let kD = 1; kD < DD.length; kD++) {
        let cD = DD[kD];
        (cD.from > aD.from || cD.to < aD.to) && (aD = cD, ED = kD)
      }
      let cD = aD instanceof WD && aD.index < 0 ? null : aD.parent,
        mD = DD.slice();
      return cD ? mD[ED] = cD : mD.splice(ED, 1), new GD(mD, aD)
    }
    class GD {
      constructor(DD, ED) {
        this.heads = DD, this.node = ED
      }
      get next() {
        return ND(this.heads)
      }
    }
    class tD {
      get name() {
        return this.type.name
      }
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = ED & ~SD.EnterBracketed, DD instanceof WD) this.yieldNode(DD);
        else {
          this._tree = DD.context.parent, this.buffer = DD.context;
          for (let ED = DD._parent; ED; ED = ED._parent) this.stack.unshift(ED.index);
          this.bufferNode = DD, this.yieldBuf(DD.index)
        }
      }
      yieldNode(DD) {
        return !!DD && (this._tree = DD, this.type = DD.type, this.from = DD.from, this.to = DD.to, !0)
      }
      yieldBuf(DD, ED) {
        this.index = DD;
        let {
          start: aD,
          buffer: cD
        } = this.buffer;
        return this.type = ED || cD.set.types[cD.buffer[DD]], this.from = aD + cD.buffer[DD + 1], this.to = aD + cD.buffer[DD + 2], !0
      }
      yield(DD) {
        return !!DD && (DD instanceof WD ? (this.buffer = null, this.yieldNode(DD)) : (this.buffer = DD.context, this.yieldBuf(DD.index, DD.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(DD, ED, aD) {
        if (!this.buffer) return this.yield(this._tree.nextChild(DD < 0 ? this._tree._tree.children.length - 1 : 0, DD, ED, aD, this.mode));
        let {
          buffer: cD
        } = this.buffer, mD = cD.findChild(this.index + 4, cD.buffer[this.index + 3], DD, ED - this.buffer.start, aD);
        return !(mD < 0) && (this.stack.push(this.index), this.yieldBuf(mD))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(DD) {
        return this.enterChild(1, DD, 2)
      }
      childBefore(DD) {
        return this.enterChild(-1, DD, -2)
      }
      enter(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(aD & SD.ExcludeBuffers) && this.enterChild(1, DD, ED) : this.yield(this._tree.enter(DD, ED, aD))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & SD.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let DD = this.mode & SD.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(DD)
      }
      sibling(DD) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + DD, DD, 0, 4, this.mode));
        let {
          buffer: ED
        } = this.buffer, aD = this.stack.length - 1;
        if (DD < 0) {
          let DD = aD < 0 ? 0 : this.stack[aD] + 4;
          if (this.index != DD) return this.yieldBuf(ED.findChild(DD, this.index, -1, 0, 4))
        } else {
          let DD = ED.buffer[this.index + 3];
          if (DD < (aD < 0 ? ED.buffer.length : ED.buffer[this.stack[aD] + 3])) return this.yieldBuf(DD)
        }
        return aD < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + DD, DD, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(DD) {
        let ED, aD, {
          buffer: cD
        } = this;
        if (cD) {
          if (DD > 0) {
            if (this.index < cD.buffer.buffer.length) return !1
          } else
            for (let DD = 0; DD < this.index; DD++)
              if (cD.buffer.buffer[DD + 3] < this.index) return !1;
          ({
            index: ED,
            parent: aD
          } = cD)
        } else({
          index: ED,
          _parent: aD
        } = this._tree);
        for (; aD;
          ({
            index: ED,
            _parent: aD
          } = aD))
          if (ED > -1)
            for (let cD = ED + DD, mD = DD < 0 ? -1 : aD._tree.children.length; cD != mD; cD += DD) {
              let DD = aD._tree.children[cD];
              if (this.mode & SD.IncludeAnonymous || DD instanceof jD || !DD.type.isAnonymous || KD(DD)) return !1
            }
        return !0
      }
      move(DD, ED) {
        if (ED && this.enterChild(DD, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(DD)) return !0;
          if (this.atLastNode(DD) || !this.parent()) return !1
        }
      }
      next() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, DD)
      }
      prev() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, DD)
      }
      moveTo(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (ED < 1 ? this.from >= DD : this.from > DD) || (ED > -1 ? this.to <= DD : this.to < DD)) && this.parent(););
        for (; this.enterChild(1, DD, ED););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let DD = this.bufferNode,
          ED = null,
          aD = 0;
        if (DD && DD.context == this.buffer) DD: for (let cD = this.index, mD = this.stack.length; mD >= 0;) {
          for (let kD = DD; kD; kD = kD._parent)
            if (kD.index == cD) {
              if (cD == this.index) return kD;
              ED = kD, aD = mD + 1;
              break DD
            } cD = this.stack[--mD]
        }
        for (let cD = aD; cD < this.stack.length; cD++) ED = new PD(this.buffer, ED, this.stack[cD]);
        return this.bufferNode = new PD(this.buffer, ED, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(DD, ED) {
        for (let aD = 0;;) {
          let cD = !1;
          if (this.type.isAnonymous || !1 !== DD(this)) {
            if (this.firstChild()) {
              aD++;
              continue
            }
            this.type.isAnonymous || (cD = !0)
          }
          for (;;) {
            if (cD && ED && ED(this), cD = this.type.isAnonymous, !aD) return;
            if (this.nextSibling()) break;
            this.parent(), aD--, cD = !0
          }
        }
      }
      matchContext(DD) {
        if (!this.buffer) return MD(this.node.parent, DD);
        let {
          buffer: ED
        } = this.buffer, {
          types: aD
        } = ED.set;
        for (let cD = DD.length - 1, mD = this.stack.length - 1; cD >= 0; mD--) {
          if (mD < 0) return MD(this._tree, DD, cD);
          let kD = aD[ED.buffer[this.stack[mD]]];
          if (!kD.isAnonymous) {
            if (DD[cD] && DD[cD] != kD.name) return !1;
            cD--
          }
        }
        return !0
      }
    }

    function KD(DD) {
      return DD.children.some((DD => DD instanceof jD || !DD.type.isAnonymous || KD(DD)))
    }
    const HD = new WeakMap;

    function QD(DD, ED) {
      if (!DD.isAnonymous || ED instanceof jD || ED.type != DD) return 1;
      let aD = HD.get(ED);
      if (null == aD) {
        aD = 1;
        for (let cD of ED.children) {
          if (cD.type != DD || !(cD instanceof CD)) {
            aD = 1;
            break
          }
          aD += QD(DD, cD)
        }
        HD.set(ED, aD)
      }
      return aD
    }

    function rD(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
      let sD = 0;
      for (let SD = cD; SD < mD; SD++) sD += QD(DD, ED[SD]);
      let ID = Math.ceil(1.5 * sD / 8),
        uD = [],
        yD = [];
      return function ED(aD, cD, mD, TD, vD) {
        for (let sD = mD; sD < TD;) {
          let mD = sD,
            SD = cD[sD],
            CD = QD(DD, aD[sD]);
          for (sD++; sD < TD; sD++) {
            let ED = QD(DD, aD[sD]);
            if (CD + ED >= ID) break;
            CD += ED
          }
          if (sD == mD + 1) {
            if (CD > ID) {
              let DD = aD[mD];
              ED(DD.children, DD.positions, 0, DD.children.length, cD[mD] + vD);
              continue
            }
            uD.push(aD[mD])
          } else {
            let ED = cD[sD - 1] + aD[sD - 1].length - SD;
            uD.push(rD(DD, aD, cD, mD, sD, SD, ED, null, nD))
          }
          yD.push(SD + vD - kD)
        }
      }(ED, aD, cD, mD, 0), (vD || nD)(uD, yD, TD)
    }
    class qD {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(DD, ED, aD) {
        let cD = this.map.get(DD);
        cD || this.map.set(DD, cD = new Map), cD.set(ED, aD)
      }
      getBuffer(DD, ED) {
        let aD = this.map.get(DD);
        return aD && aD.get(ED)
      }
      set(DD, ED) {
        DD instanceof PD ? this.setBuffer(DD.context.buffer, DD.index, ED) : DD instanceof WD && this.map.set(DD.tree, ED)
      }
      get(DD) {
        return DD instanceof PD ? this.getBuffer(DD.context.buffer, DD.index) : DD instanceof WD ? this.map.get(DD.tree) : void 0
      }
      cursorSet(DD, ED) {
        DD.buffer ? this.setBuffer(DD.buffer.buffer, DD.index, ED) : this.map.set(DD.tree, ED)
      }
      cursorGet(DD) {
        return DD.buffer ? this.getBuffer(DD.buffer.buffer, DD.index) : this.map.get(DD.tree)
      }
    }
    class BD {
      constructor(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          kD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = DD, this.to = ED, this.tree = aD, this.offset = cD, this.open = (mD ? 1 : 0) | (kD ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          cD = [new BD(0, DD.length, DD, 0, !1, aD)];
        for (let mD of ED) mD.to > DD.length && cD.push(mD);
        return cD
      }
      static applyChanges(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!ED.length) return DD;
        let cD = [],
          mD = 1,
          kD = DD.length ? DD[0] : null;
        for (let TD = 0, vD = 0, nD = 0;; TD++) {
          let sD = TD < ED.length ? ED[TD] : null,
            ID = sD ? sD.fromA : 1e9;
          if (ID - vD >= aD)
            for (; kD && kD.from < ID;) {
              let ED = kD;
              if (vD >= ED.from || ID <= ED.to || nD) {
                let DD = Math.max(ED.from, vD) - nD,
                  aD = Math.min(ED.to, ID) - nD;
                ED = DD >= aD ? null : new BD(DD, aD, ED.tree, ED.offset + nD, TD > 0, !!sD)
              }
              if (ED && cD.push(ED), kD.to > ID) break;
              kD = mD < DD.length ? DD[mD++] : null
            }
          if (!sD) break;
          vD = sD.toA, nD = sD.toA - sD.toB
        }
        return cD
      }
    }
    class JD {
      startParse(DD, ED, aD) {
        return "string" == typeof DD && (DD = new RD(DD)), aD = aD ? aD.length ? aD.map((DD => new kD(DD.from, DD.to))) : [new kD(0, 0)] : [new kD(0, DD.length)], this.createParse(DD, ED || [], aD)
      }
      parse(DD, ED, aD) {
        let cD = this.startParse(DD, ED, aD);
        for (;;) {
          let DD = cD.advance();
          if (DD) return DD
        }
      }
    }
    class RD {
      constructor(DD) {
        this.string = DD
      }
      get length() {
        return this.string.length
      }
      chunk(DD) {
        return this.string.slice(DD)
      }
      get lineChunks() {
        return !1
      }
      read(DD, ED) {
        return this.string.slice(DD, ED)
      }
    }
    new TD({
      perNode: !0
    })
  },
  55552: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => yD,
      e: () => nD,
      f: () => uD,
      j: () => HD
    });
    var cD = aD(55549);
    let mD = 0;
    class kD {
      constructor(DD, ED, aD, cD) {
        this.name = DD, this.set = ED, this.base = aD, this.modified = cD, this.id = mD++
      }
      toString() {
        let {
          name: DD
        } = this;
        for (let ED of this.modified) ED.name && (DD = `${ED.name}(${DD})`);
        return DD
      }
      static define(DD, ED) {
        let aD = "string" == typeof DD ? DD : "?";
        if (DD instanceof kD && (ED = DD), null === ED || void 0 === ED ? void 0 : ED.base) throw new Error("Can not derive from a modified tag");
        let cD = new kD(aD, [], null, []);
        if (cD.set.push(cD), ED)
          for (let mD of ED.set) cD.set.push(mD);
        return cD
      }
      static defineModifier(DD) {
        let ED = new vD(DD);
        return DD => DD.modified.indexOf(ED) > -1 ? DD : vD.get(DD.base || DD, DD.modified.concat(ED).sort(((DD, ED) => DD.id - ED.id)))
      }
    }
    let TD = 0;
    class vD {
      constructor(DD) {
        this.name = DD, this.instances = [], this.id = TD++
      }
      static get(DD, ED) {
        if (!ED.length) return DD;
        let aD = ED[0].instances.find((aD => {
          return aD.base == DD && (cD = ED, mD = aD.modified, cD.length == mD.length && cD.every(((DD, ED) => DD == mD[ED])));
          var cD, mD
        }));
        if (aD) return aD;
        let cD = [],
          mD = new kD(DD.name, cD, DD, ED);
        for (let kD of ED) kD.instances.push(mD);
        let TD = function(DD) {
          let ED = [
            []
          ];
          for (let aD = 0; aD < DD.length; aD++)
            for (let cD = 0, mD = ED.length; cD < mD; cD++) ED.push(ED[cD].concat(DD[aD]));
          return ED.sort(((DD, ED) => ED.length - DD.length))
        }(ED);
        for (let kD of DD.set)
          if (!kD.modified.length)
            for (let DD of TD) cD.push(vD.get(kD, DD));
        return mD
      }
    }

    function nD(DD) {
      let ED = Object.create(null);
      for (let aD in DD) {
        let cD = DD[aD];
        Array.isArray(cD) || (cD = [cD]);
        for (let DD of aD.split(" "))
          if (DD) {
            let aD = [],
              mD = 2,
              kD = DD;
            for (let ED = 0;;) {
              if ("..." == kD && ED > 0 && ED + 3 == DD.length) {
                mD = 1;
                break
              }
              let cD = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(kD);
              if (!cD) throw new RangeError("Invalid path: " + DD);
              if (aD.push("*" == cD[0] ? "" : '"' == cD[0][0] ? JSON.parse(cD[0]) : cD[0]), ED += cD[0].length, ED == DD.length) break;
              let TD = DD[ED++];
              if (ED == DD.length && "!" == TD) {
                mD = 0;
                break
              }
              if ("/" != TD) throw new RangeError("Invalid path: " + DD);
              kD = DD.slice(ED)
            }
            let TD = aD.length - 1,
              vD = aD[TD];
            if (!vD) throw new RangeError("Invalid path: " + DD);
            let nD = new ID(cD, mD, TD > 0 ? aD.slice(0, TD) : null);
            ED[vD] = nD.sort(ED[vD])
          }
      }
      return sD.add(ED)
    }
    const sD = new cD.h({
      combine(DD, ED) {
        let aD, cD, mD;
        for (; DD || ED;) {
          if (!DD || ED && DD.depth >= ED.depth ? (mD = ED, ED = ED.next) : (mD = DD, DD = DD.next), aD && aD.mode == mD.mode && !mD.context && !aD.context) continue;
          let kD = new ID(mD.tags, mD.mode, mD.context);
          aD ? aD.next = kD : cD = kD, aD = kD
        }
        return cD
      }
    });
    class ID {
      constructor(DD, ED, aD, cD) {
        this.tags = DD, this.mode = ED, this.context = aD, this.next = cD
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(DD) {
        return !DD || DD.depth < this.depth ? (this.next = DD, this) : (DD.next = this.sort(DD.next), DD)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function uD(DD, ED) {
      let aD = Object.create(null);
      for (let kD of DD)
        if (Array.isArray(kD.tag))
          for (let DD of kD.tag) aD[DD.id] = kD.class;
        else aD[kD.tag.id] = kD.class;
      let {
        scope: cD,
        all: mD = null
      } = ED || {};
      return {
        style: DD => {
          let ED = mD;
          for (let cD of DD)
            for (let DD of cD.set) {
              let cD = aD[DD.id];
              if (cD) {
                ED = ED ? ED + " " + cD : cD;
                break
              }
            }
          return ED
        },
        scope: cD
      }
    }

    function yD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : DD.length,
        kD = new SD(cD, Array.isArray(ED) ? ED : [ED], aD);
      kD.highlightRange(DD.cursor(), cD, mD, "", kD.highlighters), kD.flush(mD)
    }
    ID.empty = new ID([], 2, null);
    class SD {
      constructor(DD, ED, aD) {
        this.at = DD, this.highlighters = ED, this.span = aD, this.class = ""
      }
      startSpan(DD, ED) {
        ED != this.class && (this.flush(DD), DD > this.at && (this.at = DD), this.class = ED)
      }
      flush(DD) {
        DD > this.at && this.class && this.span(this.at, DD, this.class)
      }
      highlightRange(DD, ED, aD, mD, kD) {
        let {
          type: TD,
          from: vD,
          to: nD
        } = DD;
        if (vD >= aD || nD <= ED) return;
        TD.isTop && (kD = this.highlighters.filter((DD => !DD.scope || DD.scope(TD))));
        let uD = mD,
          yD = function(DD) {
            let ED = DD.type.prop(sD);
            for (; ED && ED.context && !DD.matchContext(ED.context);) ED = ED.next;
            return ED || null
          }(DD) || ID.empty,
          SD = function(DD, ED) {
            let aD = null;
            for (let cD of DD) {
              let DD = cD.style(ED);
              DD && (aD = aD ? aD + " " + DD : DD)
            }
            return aD
          }(kD, yD.tags);
        if (SD && (uD && (uD += " "), uD += SD, 1 == yD.mode && (mD += (mD ? " " : "") + SD)), this.startSpan(Math.max(ED, vD), uD), yD.opaque) return;
        let CD = DD.tree && DD.tree.prop(cD.h.mounted);
        if (CD && CD.overlay) {
          let cD = DD.node.enter(CD.overlay[0].from + vD, 1),
            TD = this.highlighters.filter((DD => !DD.scope || DD.scope(CD.tree.type))),
            sD = DD.firstChild();
          for (let ID = 0, yD = vD;; ID++) {
            let SD = ID < CD.overlay.length ? CD.overlay[ID] : null,
              FD = SD ? SD.from + vD : nD,
              jD = Math.max(ED, yD),
              VD = Math.min(aD, FD);
            if (jD < VD && sD)
              for (; DD.from < VD && (this.highlightRange(DD, jD, VD, mD, kD), this.startSpan(Math.min(VD, DD.to), uD), !(DD.to >= FD) && DD.nextSibling()););
            if (!SD || FD > aD) break;
            yD = SD.to + vD, yD > ED && (this.highlightRange(cD.cursor(), Math.max(ED, SD.from + vD), Math.min(aD, yD), "", TD), this.startSpan(Math.min(aD, yD), uD))
          }
          sD && DD.parent()
        } else if (DD.firstChild()) {
          CD && (mD = "");
          do {
            if (!(DD.to <= ED)) {
              if (DD.from >= aD) break;
              this.highlightRange(DD, ED, aD, mD, kD), this.startSpan(Math.min(aD, DD.to), uD)
            }
          } while (DD.nextSibling());
          DD.parent()
        }
      }
    }
    const CD = kD.define,
      FD = CD(),
      jD = CD(),
      VD = CD(jD),
      eD = CD(jD),
      bD = CD(),
      WD = CD(bD),
      wD = CD(bD),
      MD = CD(),
      AD = CD(MD),
      PD = CD(),
      ND = CD(),
      GD = CD(),
      tD = CD(GD),
      KD = CD(),
      HD = {
        comment: FD,
        lineComment: CD(FD),
        blockComment: CD(FD),
        docComment: CD(FD),
        name: jD,
        variableName: CD(jD),
        typeName: VD,
        tagName: CD(VD),
        propertyName: eD,
        attributeName: CD(eD),
        className: CD(jD),
        labelName: CD(jD),
        namespace: CD(jD),
        macroName: CD(jD),
        literal: bD,
        string: WD,
        docString: CD(WD),
        character: CD(WD),
        attributeValue: CD(WD),
        number: wD,
        integer: CD(wD),
        float: CD(wD),
        bool: CD(bD),
        regexp: CD(bD),
        escape: CD(bD),
        color: CD(bD),
        url: CD(bD),
        keyword: PD,
        self: CD(PD),
        null: CD(PD),
        atom: CD(PD),
        unit: CD(PD),
        modifier: CD(PD),
        operatorKeyword: CD(PD),
        controlKeyword: CD(PD),
        definitionKeyword: CD(PD),
        moduleKeyword: CD(PD),
        operator: ND,
        derefOperator: CD(ND),
        arithmeticOperator: CD(ND),
        logicOperator: CD(ND),
        bitwiseOperator: CD(ND),
        compareOperator: CD(ND),
        updateOperator: CD(ND),
        definitionOperator: CD(ND),
        typeOperator: CD(ND),
        controlOperator: CD(ND),
        punctuation: GD,
        separator: CD(GD),
        bracket: tD,
        angleBracket: CD(tD),
        squareBracket: CD(tD),
        paren: CD(tD),
        brace: CD(tD),
        content: MD,
        heading: AD,
        heading1: CD(AD),
        heading2: CD(AD),
        heading3: CD(AD),
        heading4: CD(AD),
        heading5: CD(AD),
        heading6: CD(AD),
        contentSeparator: CD(MD),
        list: CD(MD),
        quote: CD(MD),
        emphasis: CD(MD),
        strong: CD(MD),
        link: CD(MD),
        monospace: CD(MD),
        strikethrough: CD(MD),
        inserted: CD(),
        deleted: CD(),
        changed: CD(),
        invalid: CD(),
        meta: KD,
        documentMeta: CD(KD),
        annotation: CD(KD),
        processingInstruction: CD(KD),
        definition: kD.defineModifier("definition"),
        constant: kD.defineModifier("constant"),
        function: kD.defineModifier("function"),
        standard: kD.defineModifier("standard"),
        local: kD.defineModifier("local"),
        special: kD.defineModifier("special")
      };
    for (let QD in HD) {
      let DD = HD[QD];
      DD instanceof kD && (DD.name = QD)
    }
    uD([{
      tag: HD.link,
      class: "tok-link"
    }, {
      tag: HD.heading,
      class: "tok-heading"
    }, {
      tag: HD.emphasis,
      class: "tok-emphasis"
    }, {
      tag: HD.strong,
      class: "tok-strong"
    }, {
      tag: HD.keyword,
      class: "tok-keyword"
    }, {
      tag: HD.atom,
      class: "tok-atom"
    }, {
      tag: HD.bool,
      class: "tok-bool"
    }, {
      tag: HD.url,
      class: "tok-url"
    }, {
      tag: HD.labelName,
      class: "tok-labelName"
    }, {
      tag: HD.inserted,
      class: "tok-inserted"
    }, {
      tag: HD.deleted,
      class: "tok-deleted"
    }, {
      tag: HD.literal,
      class: "tok-literal"
    }, {
      tag: HD.string,
      class: "tok-string"
    }, {
      tag: HD.number,
      class: "tok-number"
    }, {
      tag: [HD.regexp, HD.escape, HD.special(HD.string)],
      class: "tok-string2"
    }, {
      tag: HD.variableName,
      class: "tok-variableName"
    }, {
      tag: HD.local(HD.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: HD.definition(HD.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: HD.special(HD.variableName),
      class: "tok-variableName2"
    }, {
      tag: HD.definition(HD.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: HD.typeName,
      class: "tok-typeName"
    }, {
      tag: HD.namespace,
      class: "tok-namespace"
    }, {
      tag: HD.className,
      class: "tok-className"
    }, {
      tag: HD.macroName,
      class: "tok-macroName"
    }, {
      tag: HD.propertyName,
      class: "tok-propertyName"
    }, {
      tag: HD.operator,
      class: "tok-operator"
    }, {
      tag: HD.comment,
      class: "tok-comment"
    }, {
      tag: HD.meta,
      class: "tok-meta"
    }, {
      tag: HD.invalid,
      class: "tok-invalid"
    }, {
      tag: HD.punctuation,
      class: "tok-punctuation"
    }])
  },
  55569: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD.e,
      f: () => TD.u,
      h: () => TD.E,
      l: () => TD.F,
      m: () => vD.k,
      n: () => Aa,
      q: () => vD.L,
      s: () => vD.cb
    });
    var cD = aD(1896),
      mD = aD(1889),
      kD = aD(70),
      TD = aD(55517),
      vD = aD(55524),
      nD = aD(55542),
      sD = aD(55549);

    function ID(DD, ED) {
      return aD => {
        let {
          state: cD,
          dispatch: mD
        } = aD;
        if (cD.readOnly) return !1;
        let kD = DD(ED, cD);
        return !!kD && (mD(cD.update(kD)), !0)
      }
    }
    const uD = ID(VD, 0),
      yD = ID(jD, 0),
      SD = ID(((DD, ED) => jD(DD, ED, function(DD) {
        let ED = [];
        for (let aD of DD.selection.zy) {
          let cD = DD.doc.lineAt(aD.from),
            mD = aD.to <= cD.to ? cD : DD.doc.lineAt(aD.to);
          mD.from > cD.from && mD.from == aD.to && (mD = aD.to == cD.to + 1 ? cD : DD.doc.lineAt(aD.to - 1));
          let kD = ED.length - 1;
          kD >= 0 && ED[kD].to > cD.from ? ED[kD].to = mD.to : ED.push({
            from: cD.from + /^\s*/.exec(cD.text)[0].length,
            to: mD.to
          })
        }
        return ED
      }(ED))), 0);

    function CD(DD, ED) {
      let aD = DD.languageDataAt("commentTokens", ED, 1);
      return aD.length ? aD[0] : {}
    }
    const FD = 50;

    function jD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ED.selection.zy,
        cD = aD.map((DD => CD(ED, DD.from).block));
      if (!cD.every((DD => DD))) return null;
      let mD = aD.map(((DD, aD) => function(DD, ED, aD, cD) {
        let mD, kD, {
            open: TD,
            close: vD
          } = ED,
          nD = DD.sliceDoc(aD - FD, aD),
          sD = DD.sliceDoc(cD, cD + FD),
          ID = /\s*$/.exec(nD)[0].length,
          uD = /^\s*/.exec(sD)[0].length,
          yD = nD.length - ID;
        if (nD.slice(yD - TD.length, yD) == TD && sD.slice(uD, uD + vD.length) == vD) return {
          open: {
            pos: aD - ID,
            margin: ID && 1
          },
          close: {
            pos: cD + uD,
            margin: uD && 1
          }
        };
        cD - aD <= 2 * FD ? mD = kD = DD.sliceDoc(aD, cD) : (mD = DD.sliceDoc(aD, aD + FD), kD = DD.sliceDoc(cD - FD, cD));
        let SD = /^\s*/.exec(mD)[0].length,
          CD = /\s*$/.exec(kD)[0].length,
          jD = kD.length - CD - vD.length;
        return mD.slice(SD, SD + TD.length) == TD && kD.slice(jD, jD + vD.length) == vD ? {
          open: {
            pos: aD + SD + TD.length,
            margin: /\s/.test(mD.charAt(SD + TD.length)) ? 1 : 0
          },
          close: {
            pos: cD - CD - vD.length,
            margin: /\s/.test(kD.charAt(jD - 1)) ? 1 : 0
          }
        } : null
      }(ED, cD[aD], DD.from, DD.to)));
      if (2 != DD && !mD.every((DD => DD))) return {
        changes: ED.changes(aD.map(((DD, ED) => mD[ED] ? [] : [{
          from: DD.from,
          insert: cD[ED].open + " "
        }, {
          from: DD.to,
          insert: " " + cD[ED].close
        }])))
      };
      if (1 != DD && mD.some((DD => DD))) {
        let DD = [];
        for (let ED, aD = 0; aD < mD.length; aD++)
          if (ED = mD[aD]) {
            let mD = cD[aD],
              {
                open: kD,
                close: TD
              } = ED;
            DD.push({
              from: kD.pos - mD.open.length,
              to: kD.pos + kD.margin
            }, {
              from: TD.pos - TD.margin,
              to: TD.pos + mD.close.length
            })
          } return {
          changes: DD
        }
      }
      return null
    }

    function VD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ED.selection.zy,
        cD = [],
        mD = -1;
      DD: for (let {
          from: kD,
          to: TD
        }
        of aD) {
        let DD, aD = cD.length,
          vD = 1e9;
        for (let nD = kD; nD <= TD;) {
          let aD = ED.doc.lineAt(nD);
          if (void 0 == DD && (DD = CD(ED, aD.from).line, !DD)) continue DD;
          if (aD.from > mD && (kD == TD || TD > aD.from)) {
            mD = aD.from;
            let ED = /^\s*/.exec(aD.text)[0].length,
              kD = ED == aD.length,
              TD = aD.text.slice(ED, ED + DD.length) == DD ? ED : -1;
            ED < aD.text.length && ED < vD && (vD = ED), cD.push({
              line: aD,
              comment: TD,
              token: DD,
              indent: ED,
              empty: kD,
              single: !1
            })
          }
          nD = aD.to + 1
        }
        if (vD < 1e9)
          for (let ED = aD; ED < cD.length; ED++) cD[ED].indent < cD[ED].line.text.length && (cD[ED].indent = vD);
        cD.length == aD + 1 && (cD[aD].single = !0)
      }
      if (2 != DD && cD.some((DD => DD.comment < 0 && (!DD.empty || DD.single)))) {
        let DD = [];
        for (let {
            line: ED,
            token: mD,
            indent: kD,
            empty: TD,
            single: vD
          }
          of cD) !vD && TD || DD.push({
          from: ED.from + kD,
          insert: mD + " "
        });
        let aD = ED.changes(DD);
        return {
          changes: aD,
          selection: ED.selection.map(aD, 1)
        }
      }
      if (1 != DD && cD.some((DD => DD.comment >= 0))) {
        let DD = [];
        for (let {
            line: ED,
            comment: aD,
            token: mD
          }
          of cD)
          if (aD >= 0) {
            let cD = ED.from + aD,
              kD = cD + mD.length;
            " " == ED.text[kD - ED.from] && kD++, DD.push({
              from: cD,
              to: kD
            })
          } return {
          changes: DD
        }
      }
      return null
    }
    const eD = TD.e.define(),
      bD = TD.e.define(),
      WD = TD.p.define(),
      wD = TD.p.define({
        combine: DD => (0, TD.Q)(DD, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (DD, ED) => ED
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (DD, ED) => (aD, cD) => DD(aD, cD) || ED(aD, cD)
        })
      }),
      MD = TD.F.define({
        create: () => LD.empty,
        update(DD, ED) {
          let aD = ED.state.facet(wD),
            cD = ED.annotation(eD);
          if (cD) {
            let mD = KD.fromTransaction(ED, cD.selection),
              kD = cD.side,
              TD = 0 == kD ? DD.undone : DD.done;
            return TD = mD ? HD(TD, TD.length, aD.minDepth, mD) : BD(TD, ED.startState.selection), new LD(0 == kD ? cD.rest : TD, 0 == kD ? TD : cD.rest)
          }
          let mD = ED.annotation(bD);
          if ("full" != mD && "before" != mD || (DD = DD.isolate()), !1 === ED.annotation(TD.J.addToHistory)) return ED.changes.empty ? DD : DD.addMapping(ED.changes.desc);
          let kD = KD.fromTransaction(ED),
            vD = ED.annotation(TD.J.time),
            nD = ED.annotation(TD.J.userEvent);
          return kD ? DD = DD.addChanges(kD, vD, nD, aD, ED) : ED.selection && (DD = DD.addSelection(ED.startState.selection, vD, nD, aD.newGroupDelay)), "full" != mD && "after" != mD || (DD = DD.isolate()), DD
        },
        toJSON: DD => ({
          done: DD.done.map((DD => DD.toJSON())),
          undone: DD.undone.map((DD => DD.toJSON()))
        }),
        fromJSON: DD => new LD(DD.done.map(KD.fromJSON), DD.undone.map(KD.fromJSON))
      });

    function AD(DD, ED) {
      return function(aD) {
        let {
          state: cD,
          dispatch: mD
        } = aD;
        if (!ED && cD.readOnly) return !1;
        let kD = cD.field(MD, !1);
        if (!kD) return !1;
        let TD = kD.pop(DD, cD, ED);
        return !!TD && (mD(TD), !0)
      }
    }
    const PD = AD(0, !1),
      ND = AD(1, !1),
      GD = AD(0, !0),
      tD = AD(1, !0);
    class KD {
      constructor(DD, ED, aD, cD, mD) {
        this.changes = DD, this.effects = ED, this.mapped = aD, this.startSelection = cD, this.selectionsAfter = mD
      }
      setSelAfter(DD) {
        return new KD(this.changes, this.effects, this.mapped, this.startSelection, DD)
      }
      toJSON() {
        var DD, ED, aD;
        return {
          changes: null === (DD = this.changes) || void 0 === DD ? void 0 : DD.toJSON(),
          mapped: null === (ED = this.mapped) || void 0 === ED ? void 0 : ED.toJSON(),
          startSelection: null === (aD = this.startSelection) || void 0 === aD ? void 0 : aD.toJSON(),
          selectionsAfter: this.selectionsAfter.map((DD => DD.toJSON()))
        }
      }
      static fromJSON(DD) {
        return new KD(DD.changes && TD.ChangeSet.fromJSON(DD.changes), [], DD.mapped && TD.f.fromJSON(DD.mapped), DD.startSelection && TD.n.fromJSON(DD.startSelection), DD.selectionsAfter.map(TD.n.fromJSON))
      }
      static fromTransaction(DD, ED) {
        let aD = rD;
        for (let cD of DD.startState.facet(WD)) {
          let ED = cD(DD);
          ED.length && (aD = aD.concat(ED))
        }
        return !aD.length && DD.changes.empty ? null : new KD(DD.changes.invert(DD.startState.doc), aD, void 0, ED || DD.startState.selection, rD)
      }
      static selection(DD) {
        return new KD(void 0, rD, void 0, void 0, DD)
      }
    }

    function HD(DD, ED, aD, cD) {
      let mD = ED + 1 > aD + 20 ? ED - aD - 1 : 0,
        kD = DD.slice(mD, ED);
      return kD.push(cD), kD
    }

    function QD(DD, ED) {
      return DD.length ? ED.length ? DD.concat(ED) : DD : ED
    }
    const rD = [],
      qD = 200;

    function BD(DD, ED) {
      if (DD.length) {
        let aD = DD[DD.length - 1],
          cD = aD.selectionsAfter.slice(Math.max(0, aD.selectionsAfter.length - qD));
        return cD.length && cD[cD.length - 1].eq(ED) ? DD : (cD.push(ED), HD(DD, DD.length - 1, 1e9, aD.setSelAfter(cD)))
      }
      return [KD.selection([ED])]
    }

    function JD(DD) {
      let ED = DD[DD.length - 1],
        aD = DD.slice();
      return aD[DD.length - 1] = ED.setSelAfter(ED.selectionsAfter.slice(0, ED.selectionsAfter.length - 1)), aD
    }

    function RD(DD, ED) {
      if (!DD.length) return DD;
      let aD = DD.length,
        cD = rD;
      for (; aD;) {
        let mD = XD(DD[aD - 1], ED, cD);
        if (mD.changes && !mD.changes.empty || mD.effects.length) {
          let ED = DD.slice(0, aD);
          return ED[aD - 1] = mD, ED
        }
        ED = mD.mapped, aD--, cD = mD.selectionsAfter
      }
      return cD.length ? [KD.selection(cD)] : rD
    }

    function XD(DD, ED, aD) {
      let cD = QD(DD.selectionsAfter.length ? DD.selectionsAfter.map((DD => DD.map(ED))) : rD, aD);
      if (!DD.changes) return KD.selection(cD);
      let mD = DD.changes.map(ED),
        kD = ED.mapDesc(DD.changes, !0),
        vD = DD.mapped ? DD.mapped.composeDesc(kD) : kD;
      return new KD(mD, TD.E.mapEffects(DD.effects, ED), vD, DD.startSelection.map(kD), cD)
    }
    const oD = /^(input\.type|delete)($|\.)/;
    class LD {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = DD, this.undone = ED, this.prevTime = aD, this.prevUserEvent = cD
      }
      isolate() {
        return this.prevTime ? new LD(this.done, this.undone) : this
      }
      addChanges(DD, ED, aD, cD, mD) {
        let kD = this.done,
          vD = kD[kD.length - 1];
        return kD = vD && vD.changes && !vD.changes.empty && DD.changes && (!aD || oD.test(aD)) && (!vD.selectionsAfter.length && ED - this.prevTime < cD.newGroupDelay && cD.joinToEvent(mD, function(DD, ED) {
          let aD = [],
            cD = !1;
          return DD.iterChangedRanges(((DD, ED) => aD.push(DD, ED))), ED.iterChangedRanges(((DD, ED, mD, kD) => {
            for (let TD = 0; TD < aD.length;) {
              let DD = aD[TD++],
                ED = aD[TD++];
              kD >= DD && mD <= ED && (cD = !0)
            }
          })), cD
        }(vD.changes, DD.changes)) || "input.type.compose" == aD) ? HD(kD, kD.length - 1, cD.minDepth, new KD(DD.changes.compose(vD.changes), QD(TD.E.mapEffects(DD.effects, vD.changes), vD.effects), vD.mapped, vD.startSelection, rD)) : HD(kD, kD.length, cD.minDepth, DD), new LD(kD, rD, ED, aD)
      }
      addSelection(DD, ED, aD, cD) {
        let mD = this.done.length ? this.done[this.done.length - 1].selectionsAfter : rD;
        return mD.length > 0 && ED - this.prevTime < cD && aD == this.prevUserEvent && aD && /^select($|\.)/.test(aD) && (kD = mD[mD.length - 1], TD = DD, kD.zy.length == TD.zy.length && 0 === kD.zy.filter(((DD, ED) => DD.empty != TD.zy[ED].empty)).length) ? this : new LD(BD(this.done, DD), this.undone, ED, aD);
        var kD, TD
      }
      addMapping(DD) {
        return new LD(RD(this.done, DD), RD(this.undone, DD), this.prevTime, this.prevUserEvent)
      }
      pop(DD, ED, aD) {
        let cD = 0 == DD ? this.done : this.undone;
        if (0 == cD.length) return null;
        let mD = cD[cD.length - 1],
          kD = mD.selectionsAfter[0] || (mD.startSelection ? mD.startSelection.map(mD.changes.invertedDesc, 1) : ED.selection);
        if (aD && mD.selectionsAfter.length) return ED.update({
          selection: mD.selectionsAfter[mD.selectionsAfter.length - 1],
          annotations: eD.of({
            side: DD,
            rest: JD(cD),
            selection: kD
          }),
          userEvent: 0 == DD ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (mD.changes) {
          let aD = 1 == cD.length ? rD : cD.slice(0, cD.length - 1);
          return mD.mapped && (aD = RD(aD, mD.mapped)), ED.update({
            changes: mD.changes,
            selection: mD.startSelection,
            effects: mD.effects,
            annotations: eD.of({
              side: DD,
              rest: aD,
              selection: kD
            }),
            filter: !1,
            userEvent: 0 == DD ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    LD.empty = new LD(rD, rD);
    const xD = [{
      key: "Mod-z",
      run: PD,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: ND,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: ND,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: GD,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: tD,
      preventDefault: !0
    }];

    function iD(DD, ED) {
      return TD.n.create(DD.zy.map(ED), DD.mainIndex)
    }

    function zD(DD, ED) {
      return DD.update({
        selection: ED,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function fD(DD, ED) {
      let {
        state: aD,
        dispatch: cD
      } = DD, mD = iD(aD.selection, ED);
      return !mD.eq(aD.selection, !0) && (cD(zD(aD, mD)), !0)
    }

    function lD(DD, ED) {
      return TD.n.cursor(ED ? DD.to : DD.from)
    }

    function hD(DD, ED) {
      return fD(DD, (aD => aD.empty ? DD.moveByChar(aD, ED) : lD(aD, ED)))
    }

    function YD(DD) {
      return DD.textDirectionAt(DD.state.selection.main.head) == vD.d.LTR
    }
    const UD = DD => hD(DD, !YD(DD)),
      pD = DD => hD(DD, YD(DD));

    function gD(DD, ED) {
      return fD(DD, (aD => aD.empty ? DD.moveByGroup(aD, ED) : lD(aD, ED)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function ZD(DD, ED, aD) {
      if (ED.type.prop(aD)) return !0;
      let cD = ED.to - ED.from;
      return cD && (cD > 2 || /[^\s,.;:]/.test(DD.sliceDoc(ED.from, ED.to))) || ED.firstChild
    }

    function OD(DD, ED, aD) {
      let cD, mD, kD = (0, nD.ub)(DD).resolveInner(ED.head),
        vD = aD ? sD.h.closedBy : sD.h.openedBy;
      for (let TD = ED.head;;) {
        let ED = aD ? kD.childAfter(TD) : kD.childBefore(TD);
        if (!ED) break;
        ZD(DD, ED, vD) ? kD = ED : TD = aD ? ED.to : ED.from
      }
      return mD = kD.type.prop(vD) && (cD = aD ? (0, nD.jb)(DD, kD.from, 1) : (0, nD.jb)(DD, kD.to, -1)) && cD.matched ? aD ? cD.end.to : cD.end.from : aD ? kD.to : kD.from, TD.n.cursor(mD, aD ? -1 : 1)
    }

    function dD(DD, ED) {
      return fD(DD, (aD => {
        if (!aD.empty) return lD(aD, ED);
        let cD = DD.moveVertically(aD, ED);
        return cD.head != aD.head ? cD : DD.moveToLineBoundary(aD, ED)
      }))
    }
    const DE = DD => dD(DD, !1),
      EE = DD => dD(DD, !0);

    function aE(DD) {
      let ED, aD = DD.scrollDOM.clientHeight < DD.scrollDOM.scrollHeight - 2,
        cD = 0,
        mD = 0;
      if (aD) {
        for (let ED of DD.state.facet(vD.e.scrollMargins)) {
          let aD = ED(DD);
          (null === aD || void 0 === aD ? void 0 : aD.top) && (cD = Math.max(null === aD || void 0 === aD ? void 0 : aD.top, cD)), (null === aD || void 0 === aD ? void 0 : aD.bottom) && (mD = Math.max(null === aD || void 0 === aD ? void 0 : aD.bottom, mD))
        }
        ED = DD.scrollDOM.clientHeight - cD - mD
      } else ED = (DD.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: cD,
        marginBottom: mD,
        selfScroll: aD,
        height: Math.max(DD.defaultLineHeight, ED - 5)
      }
    }

    function cE(DD, ED) {
      let aD, cD = aE(DD),
        {
          state: mD
        } = DD,
        kD = iD(mD.selection, (aD => aD.empty ? DD.moveVertically(aD, ED, cD.height) : lD(aD, ED)));
      if (kD.eq(mD.selection)) return !1;
      if (cD.selfScroll) {
        let ED = DD.coordsAtPos(mD.selection.main.head),
          TD = DD.scrollDOM.getBoundingClientRect(),
          nD = TD.top + cD.marginTop,
          sD = TD.bottom - cD.marginBottom;
        ED && ED.top > nD && ED.bottom < sD && (aD = vD.e.scrollIntoView(kD.main.head, {
          y: "start",
          yMargin: ED.top - nD
        }))
      }
      return DD.dispatch(zD(mD, kD), {
        effects: aD
      }), !0
    }
    const mE = DD => cE(DD, !1),
      kE = DD => cE(DD, !0);

    function TE(DD, ED, aD) {
      let cD = DD.lineBlockAt(ED.head),
        mD = DD.moveToLineBoundary(ED, aD);
      if (mD.head == ED.head && mD.head != (aD ? cD.to : cD.from) && (mD = DD.moveToLineBoundary(ED, aD, !1)), !aD && mD.head == cD.from && cD.length) {
        let aD = /^\s*/.exec(DD.state.sliceDoc(cD.from, Math.min(cD.from + 100, cD.to)))[0].length;
        aD && ED.head != cD.from + aD && (mD = TD.n.cursor(cD.from + aD))
      }
      return mD
    }

    function vE(DD, ED, aD) {
      let cD = !1,
        mD = iD(DD.selection, (ED => {
          let mD = (0, nD.jb)(DD, ED.head, -1) || (0, nD.jb)(DD, ED.head, 1) || ED.head > 0 && (0, nD.jb)(DD, ED.head - 1, 1) || ED.head < DD.doc.length && (0, nD.jb)(DD, ED.head + 1, -1);
          if (!mD || !mD.end) return ED;
          cD = !0;
          let kD = mD.start.from == ED.head ? mD.end.to : mD.end.from;
          return aD ? TD.n.range(ED.anchor, kD) : TD.n.cursor(kD)
        }));
      return !!cD && (ED(zD(DD, mD)), !0)
    }

    function nE(DD, ED) {
      let aD = iD(DD.state.selection, (DD => {
        let aD = ED(DD);
        return TD.n.range(DD.anchor, aD.head, aD.goalColumn, aD.bidiLevel || void 0, aD.assoc)
      }));
      return !aD.eq(DD.state.selection) && (DD.dispatch(zD(DD.state, aD)), !0)
    }

    function sE(DD, ED) {
      return nE(DD, (aD => DD.moveByChar(aD, ED)))
    }
    const IE = DD => sE(DD, !YD(DD)),
      uE = DD => sE(DD, YD(DD));

    function yE(DD, ED) {
      return nE(DD, (aD => DD.moveByGroup(aD, ED)))
    }

    function SE(DD, ED) {
      return nE(DD, (aD => DD.moveVertically(aD, ED)))
    }
    const CE = DD => SE(DD, !1),
      FE = DD => SE(DD, !0);

    function jE(DD, ED) {
      return nE(DD, (aD => DD.moveVertically(aD, ED, aE(DD).height)))
    }
    const VE = DD => jE(DD, !1),
      eE = DD => jE(DD, !0),
      bE = DD => {
        let {
          state: ED,
          dispatch: aD
        } = DD;
        return aD(zD(ED, {
          anchor: 0
        })), !0
      },
      WE = DD => {
        let {
          state: ED,
          dispatch: aD
        } = DD;
        return aD(zD(ED, {
          anchor: ED.doc.length
        })), !0
      },
      wE = DD => {
        let {
          state: ED,
          dispatch: aD
        } = DD;
        return aD(zD(ED, {
          anchor: ED.selection.main.anchor,
          head: 0
        })), !0
      },
      ME = DD => {
        let {
          state: ED,
          dispatch: aD
        } = DD;
        return aD(zD(ED, {
          anchor: ED.selection.main.anchor,
          head: ED.doc.length
        })), !0
      };

    function AE(DD, ED) {
      let {
        state: aD
      } = DD, cD = aD.selection, mD = aD.selection.zy.slice();
      for (let kD of aD.selection.zy) {
        let cD = aD.doc.lineAt(kD.head);
        if (ED ? cD.to < DD.state.doc.length : cD.from > 0)
          for (let aD = kD;;) {
            let kD = DD.moveVertically(aD, ED);
            if (kD.head < cD.from || kD.head > cD.to) {
              mD.some((DD => DD.head == kD.head)) || mD.push(kD);
              break
            }
            if (kD.head == aD.head) break;
            aD = kD
          }
      }
      return mD.length != cD.zy.length && (DD.dispatch(zD(aD, TD.n.create(mD, mD.length - 1))), !0)
    }

    function PE(DD, ED) {
      if (DD.state.readOnly) return !1;
      let aD = "delete.selection",
        {
          state: cD
        } = DD,
        mD = cD.changeByRange((cD => {
          let {
            from: mD,
            to: kD
          } = cD;
          if (mD == kD) {
            let TD = ED(cD);
            TD < mD ? (aD = "delete.backward", TD = NE(DD, TD, !1)) : TD > mD && (aD = "delete.forward", TD = NE(DD, TD, !0)), mD = Math.min(mD, TD), kD = Math.max(kD, TD)
          } else mD = NE(DD, mD, !1), kD = NE(DD, kD, !0);
          return mD == kD ? {
            range: cD
          } : {
            changes: {
              from: mD,
              to: kD
            },
            range: TD.n.cursor(mD, mD < cD.head ? -1 : 1)
          }
        }));
      return !mD.changes.empty && (DD.dispatch(cD.update(mD, {
        scrollIntoView: !0,
        userEvent: aD,
        effects: "delete.selection" == aD ? vD.e.announce.of(cD.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function NE(DD, ED, aD) {
      if (DD instanceof vD.e)
        for (let cD of DD.state.facet(vD.e.atomicRanges).map((ED => ED(DD)))) cD.between(ED, ED, ((DD, cD) => {
          DD < ED && cD > ED && (ED = aD ? cD : DD)
        }));
      return ED
    }
    const GE = (DD, ED, aD) => PE(DD, (cD => {
        let mD, kD, vD = cD.from,
          {
            state: sD
          } = DD,
          ID = sD.doc.lineAt(vD);
        if (aD && !ED && vD > ID.from && vD < ID.from + 200 && !/[^ \t]/.test(mD = ID.text.slice(0, vD - ID.from))) {
          if ("\t" == mD[mD.length - 1]) return vD - 1;
          let DD = (0, TD.U)(mD, sD.tabSize) % (0, nD.S)(sD) || (0, nD.S)(sD);
          for (let ED = 0; ED < DD && " " == mD[mD.length - 1 - ED]; ED++) vD--;
          kD = vD
        } else kD = (0, TD.Y)(ID.text, vD - ID.from, ED, ED) + ID.from, kD == vD && ID.number != (ED ? sD.doc.lines : 1) ? kD += ED ? 1 : -1 : !ED && /[\ufe00-\ufe0f]/.test(ID.text.slice(kD - ID.from, vD - ID.from)) && (kD = (0, TD.Y)(ID.text, kD - ID.from, !1, !1) + ID.from);
        return kD
      })),
      tE = DD => GE(DD, !1, !0),
      KE = DD => GE(DD, !0, !1),
      HE = (DD, ED) => PE(DD, (aD => {
        let cD = aD.head,
          {
            state: mD
          } = DD,
          kD = mD.doc.lineAt(cD),
          vD = mD.charCategorizer(cD);
        for (let DD = null;;) {
          if (cD == (ED ? kD.to : kD.from)) {
            cD == aD.head && kD.number != (ED ? mD.doc.lines : 1) && (cD += ED ? 1 : -1);
            break
          }
          let nD = (0, TD.Y)(kD.text, cD - kD.from, ED) + kD.from,
            sD = kD.text.slice(Math.min(cD, nD) - kD.from, Math.max(cD, nD) - kD.from),
            ID = vD(sD);
          if (null != DD && ID != DD) break;
          " " == sD && cD == aD.head || (DD = ID), cD = nD
        }
        return cD
      })),
      QE = DD => HE(DD, !1);

    function rE(DD) {
      let ED = [],
        aD = -1;
      for (let cD of DD.selection.zy) {
        let mD = DD.doc.lineAt(cD.from),
          kD = DD.doc.lineAt(cD.to);
        if (cD.empty || cD.to != kD.from || (kD = DD.doc.lineAt(cD.to - 1)), aD >= mD.number) {
          let DD = ED[ED.length - 1];
          DD.to = kD.to, DD.zy.push(cD)
        } else ED.push({
          from: mD.from,
          to: kD.to,
          zy: [cD]
        });
        aD = kD.number + 1
      }
      return ED
    }

    function qE(DD, ED, aD) {
      if (DD.readOnly) return !1;
      let cD = [],
        mD = [];
      for (let kD of rE(DD)) {
        if (aD ? kD.to == DD.doc.length : 0 == kD.from) continue;
        let ED = DD.doc.lineAt(aD ? kD.to + 1 : kD.from - 1),
          vD = ED.length + 1;
        if (aD) {
          cD.push({
            from: kD.to,
            to: ED.to
          }, {
            from: kD.from,
            insert: ED.text + DD.lineBreak
          });
          for (let ED of kD.zy) mD.push(TD.n.range(Math.min(DD.doc.length, ED.anchor + vD), Math.min(DD.doc.length, ED.head + vD)))
        } else {
          cD.push({
            from: ED.from,
            to: kD.from
          }, {
            from: kD.to,
            insert: DD.lineBreak + ED.text
          });
          for (let DD of kD.zy) mD.push(TD.n.range(DD.anchor - vD, DD.head - vD))
        }
      }
      return !!cD.length && (ED(DD.update({
        changes: cD,
        scrollIntoView: !0,
        selection: TD.n.create(mD, DD.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function BE(DD, ED, aD) {
      if (DD.readOnly) return !1;
      let cD = [];
      for (let kD of rE(DD)) aD ? cD.push({
        from: kD.from,
        insert: DD.doc.slice(kD.from, kD.to) + DD.lineBreak
      }) : cD.push({
        from: kD.to,
        insert: DD.lineBreak + DD.doc.slice(kD.from, kD.to)
      });
      let mD = DD.changes(cD);
      return ED(DD.update({
        changes: mD,
        selection: DD.selection.map(mD, aD ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const JE = RE(!1);

    function RE(DD) {
      return ED => {
        let {
          state: aD,
          dispatch: cD
        } = ED;
        if (aD.readOnly) return !1;
        let mD = aD.changeByRange((ED => {
          let {
            from: cD,
            to: mD
          } = ED, kD = aD.doc.lineAt(cD), vD = !DD && cD == mD && function(DD, ED) {
            if (/\(\)|\[\]|\{\}/.test(DD.sliceDoc(ED - 1, ED + 1))) return {
              from: ED,
              to: ED
            };
            let aD, cD = (0, nD.ub)(DD).resolveInner(ED),
              mD = cD.childBefore(ED),
              kD = cD.childAfter(ED);
            return mD && kD && mD.to <= ED && kD.from >= ED && (aD = mD.type.prop(sD.h.closedBy)) && aD.indexOf(kD.name) > -1 && DD.doc.lineAt(mD.to).from == DD.doc.lineAt(kD.from).from && !/\S/.test(DD.sliceDoc(mD.to, kD.from)) ? {
              from: mD.to,
              to: kD.from
            } : null
          }(aD, cD);
          DD && (cD = mD = (mD <= kD.to ? kD : aD.doc.lineAt(mD)).to);
          let ID = new nD.g(aD, {
              simulateBreak: cD,
              simulateDoubleBreak: !!vD
            }),
            uD = (0, nD.W)(ID, cD);
          for (null == uD && (uD = (0, TD.U)(/^\s*/.exec(aD.doc.lineAt(cD).text)[0], aD.tabSize)); mD < kD.to && /\s/.test(kD.text[mD - kD.from]);) mD++;
          vD ? ({
            from: cD,
            to: mD
          } = vD) : cD > kD.from && cD < kD.from + 100 && !/\S/.test(kD.text.slice(0, cD)) && (cD = kD.from);
          let yD = ["", (0, nD.db)(aD, uD)];
          return vD && yD.push((0, nD.db)(aD, ID.lineIndent(kD.from, -1))), {
            changes: {
              from: cD,
              to: mD,
              insert: TD.H.of(yD)
            },
            range: TD.n.cursor(cD + 1 + yD[1].length)
          }
        }));
        return cD(aD.update(mD, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function XE(DD, ED) {
      let aD = -1;
      return DD.changeByRange((cD => {
        let mD = [];
        for (let TD = cD.from; TD <= cD.to;) {
          let kD = DD.doc.lineAt(TD);
          kD.number > aD && (cD.empty || cD.to > kD.from) && (ED(kD, mD, cD), aD = kD.number), TD = kD.to + 1
        }
        let kD = DD.changes(mD);
        return {
          changes: mD,
          range: TD.n.range(kD.mapPos(cD.anchor, 1), kD.mapPos(cD.head, 1))
        }
      }))
    }
    const oE = DD => {
        let {
          state: ED,
          dispatch: aD
        } = DD;
        return !ED.readOnly && (aD(ED.update(XE(ED, ((DD, aD) => {
          aD.push({
            from: DD.from,
            insert: ED.facet(nD.gb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      LE = DD => {
        let {
          state: ED,
          dispatch: aD
        } = DD;
        return !ED.readOnly && (aD(ED.update(XE(ED, ((DD, aD) => {
          let cD = /^\s*/.exec(DD.text)[0];
          if (!cD) return;
          let mD = (0, TD.U)(cD, ED.tabSize),
            kD = 0,
            vD = (0, nD.db)(ED, Math.max(0, mD - (0, nD.S)(ED)));
          for (; kD < cD.length && kD < vD.length && cD.charCodeAt(kD) == vD.charCodeAt(kD);) kD++;
          aD.push({
            from: DD.from + kD,
            to: DD.from + cD.length,
            insert: vD.slice(kD)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      xE = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: DD => fD(DD, (ED => OD(DD.state, ED, !YD(DD)))),
        shift: DD => nE(DD, (ED => OD(DD.state, ED, !YD(DD))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: DD => fD(DD, (ED => OD(DD.state, ED, YD(DD)))),
        shift: DD => nE(DD, (ED => OD(DD.state, ED, YD(DD))))
      }, {
        key: "Alt-ArrowUp",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD;
          return qE(ED, aD, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD;
          return BE(ED, aD, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD;
          return qE(ED, aD, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD;
          return BE(ED, aD, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: DD => AE(DD, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: DD => AE(DD, !0)
      }, {
        key: "Escape",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD, cD = ED.selection, mD = null;
          return cD.zy.length > 1 ? mD = TD.n.create([cD.main]) : cD.main.empty || (mD = TD.n.create([TD.n.cursor(cD.main.head)])), !!mD && (aD(zD(ED, mD)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: RE(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD, cD = rE(ED).map((DD => {
            let {
              from: aD,
              to: cD
            } = DD;
            return TD.n.range(aD, Math.min(cD + 1, ED.doc.length))
          }));
          return aD(ED.update({
            selection: TD.n.create(cD),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD, cD = iD(ED.selection, (DD => {
            let aD = (0, nD.ub)(ED),
              cD = aD.resolveStack(DD.from, 1);
            if (DD.empty) {
              let ED = aD.resolveStack(DD.from, -1);
              ED.node.from >= cD.node.from && ED.node.to <= cD.node.to && (cD = ED)
            }
            for (let ED = cD; ED; ED = ED.next) {
              let {
                node: aD
              } = ED;
              if ((aD.from < DD.from && aD.to >= DD.to || aD.to > DD.to && aD.from <= DD.from) && ED.next) return TD.n.range(aD.to, aD.from)
            }
            return DD
          }));
          return !cD.eq(ED.selection) && (aD(zD(ED, cD)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: LE
      }, {
        key: "Mod-]",
        run: oE
      }, {
        key: "Mod-Alt-\\",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD;
          if (ED.readOnly) return !1;
          let cD = Object.create(null),
            mD = new nD.g(ED, {
              overrideIndentation: DD => {
                let ED = cD[DD];
                return null == ED ? -1 : ED
              }
            }),
            kD = XE(ED, ((DD, aD, kD) => {
              let TD = (0, nD.W)(mD, DD.from);
              if (null == TD) return;
              /\S/.test(DD.text) || (TD = 0);
              let vD = /^\s*/.exec(DD.text)[0],
                sD = (0, nD.db)(ED, TD);
              (vD != sD || kD.from < DD.from + vD.length) && (cD[DD.from] = TD, aD.push({
                from: DD.from,
                to: DD.from + vD.length,
                insert: sD
              }))
            }));
          return kD.changes.empty || aD(ED.update(kD, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: DD => {
          if (DD.state.readOnly) return !1;
          let {
            state: ED
          } = DD, aD = ED.changes(rE(ED).map((DD => {
            let {
              from: aD,
              to: cD
            } = DD;
            return aD > 0 ? aD-- : cD < ED.doc.length && cD++, {
              from: aD,
              to: cD
            }
          }))), cD = iD(ED.selection, (ED => {
            let aD;
            if (DD.lineWrapping) {
              let cD = DD.lineBlockAt(ED.head),
                mD = DD.coordsAtPos(ED.head, ED.assoc || 1);
              mD && (aD = cD.bottom + DD.documentTop - mD.bottom + DD.defaultLineHeight / 2)
            }
            return DD.moveVertically(ED, !0, aD)
          })).map(aD);
          return DD.dispatch({
            changes: aD,
            selection: cD,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD;
          return vE(ED, aD, !1)
        }
      }, {
        key: "Mod-/",
        run: DD => {
          let {
            state: ED
          } = DD, aD = ED.doc.lineAt(ED.selection.main.from), cD = CD(DD.state, aD.from);
          return cD.line ? uD(DD) : !!cD.block && SD(DD)
        }
      }, {
        key: "Alt-A",
        run: yD
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: DD => (DD.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: UD,
        shift: IE,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: DD => gD(DD, !YD(DD)),
        shift: DD => yE(DD, !YD(DD)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: DD => fD(DD, (ED => TE(DD, ED, !YD(DD)))),
        shift: DD => nE(DD, (ED => TE(DD, ED, !YD(DD)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: pD,
        shift: uE,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: DD => gD(DD, YD(DD)),
        shift: DD => yE(DD, YD(DD)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: DD => fD(DD, (ED => TE(DD, ED, YD(DD)))),
        shift: DD => nE(DD, (ED => TE(DD, ED, YD(DD)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: DE,
        shift: CE,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: bE,
        shift: wE
      }, {
        mac: "Ctrl-ArrowUp",
        run: mE,
        shift: VE
      }, {
        key: "ArrowDown",
        run: EE,
        shift: FE,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: WE,
        shift: ME
      }, {
        mac: "Ctrl-ArrowDown",
        run: kE,
        shift: eE
      }, {
        key: "PageUp",
        run: mE,
        shift: VE
      }, {
        key: "PageDown",
        run: kE,
        shift: eE
      }, {
        key: "Home",
        run: DD => fD(DD, (ED => TE(DD, ED, !1))),
        shift: DD => nE(DD, (ED => TE(DD, ED, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: bE,
        shift: wE
      }, {
        key: "End",
        run: DD => fD(DD, (ED => TE(DD, ED, !0))),
        shift: DD => nE(DD, (ED => TE(DD, ED, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: WE,
        shift: ME
      }, {
        key: "Enter",
        run: JE,
        shift: JE
      }, {
        key: "Mod-a",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD;
          return aD(ED.update({
            selection: {
              anchor: 0,
              head: ED.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: tE,
        shift: tE,
        preventDefault: !0
      }, {
        key: "Delete",
        run: KE,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: QE,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: DD => HE(DD, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: DD => PE(DD, (ED => {
          let aD = DD.moveToLineBoundary(ED, !1).head;
          return ED.head > aD ? aD : Math.max(0, ED.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: DD => PE(DD, (ED => {
          let aD = DD.moveToLineBoundary(ED, !0).head;
          return ED.head < aD ? aD : Math.min(DD.state.doc.length, ED.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: UD,
        shift: IE,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: pD,
        shift: uE
      }, {
        key: "Ctrl-p",
        run: DE,
        shift: CE
      }, {
        key: "Ctrl-n",
        run: EE,
        shift: FE
      }, {
        key: "Ctrl-a",
        run: DD => fD(DD, (ED => TD.n.cursor(DD.lineBlockAt(ED.head).from, 1))),
        shift: DD => nE(DD, (ED => TD.n.cursor(DD.lineBlockAt(ED.head).from)))
      }, {
        key: "Ctrl-e",
        run: DD => fD(DD, (ED => TD.n.cursor(DD.lineBlockAt(ED.head).to, -1))),
        shift: DD => nE(DD, (ED => TD.n.cursor(DD.lineBlockAt(ED.head).to)))
      }, {
        key: "Ctrl-d",
        run: KE
      }, {
        key: "Ctrl-h",
        run: tE
      }, {
        key: "Ctrl-k",
        run: DD => PE(DD, (ED => {
          let aD = DD.lineBlockAt(ED.head).to;
          return ED.head < aD ? aD : Math.min(DD.state.doc.length, ED.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: QE
      }, {
        key: "Ctrl-o",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD;
          if (ED.readOnly) return !1;
          let cD = ED.changeByRange((DD => ({
            changes: {
              from: DD.from,
              to: DD.to,
              insert: TD.H.of(["", ""])
            },
            range: TD.n.cursor(DD.from)
          })));
          return aD(ED.update(cD, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: DD => {
          let {
            state: ED,
            dispatch: aD
          } = DD;
          if (ED.readOnly) return !1;
          let cD = ED.changeByRange((DD => {
            if (!DD.empty || 0 == DD.from || DD.from == ED.doc.length) return {
              range: DD
            };
            let aD = DD.from,
              cD = ED.doc.lineAt(aD),
              mD = aD == cD.from ? aD - 1 : (0, TD.Y)(cD.text, aD - cD.from, !1) + cD.from,
              kD = aD == cD.to ? aD + 1 : (0, TD.Y)(cD.text, aD - cD.from, !0) + cD.from;
            return {
              changes: {
                from: mD,
                to: kD,
                insert: ED.doc.slice(aD, kD).append(ED.doc.slice(mD, aD))
              },
              range: TD.n.cursor(kD)
            }
          }));
          return !cD.changes.empty && (aD(ED.update(cD, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: kE
      }].map((DD => ({
        mac: DD.key,
        run: DD.run,
        shift: DD.shift
      }))))),
      iE = {
        key: "Tab",
        run: oE,
        shift: LE
      };
    var zE = aD(55571),
      fE = aD(55508),
      lE = aD(55575),
      hE = function(DD) {
        void 0 === DD && (DD = {});
        var {
          crosshairCursor: ED = !1
        } = DD, aD = [];
        !1 !== DD.closeBracketsKeymap && (aD = aD.concat(fE.g)), !1 !== DD.defaultKeymap && (aD = aD.concat(xE)), !1 !== DD.searchKeymap && (aD = aD.concat(zE.j)), !1 !== DD.historyKeymap && (aD = aD.concat(xD)), !1 !== DD.foldKeymap && (aD = aD.concat(nD.L)), !1 !== DD.completionKeymap && (aD = aD.concat(fE.k)), !1 !== DD.lintKeymap && (aD = aD.concat(lE.b));
        var cD = [];
        return !1 !== DD.lineNumbers && cD.push((0, vD.Q)()), !1 !== DD.highlightActiveLineGutter && cD.push((0, vD.F)()), !1 !== DD.highlightSpecialChars && cD.push((0, vD.K)()), !1 !== DD.history && cD.push(function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [MD, wD.of(DD), vD.e.domEventHandlers({
            beforeinput(DD, ED) {
              let aD = "historyUndo" == DD.inputType ? PD : "historyRedo" == DD.inputType ? ND : null;
              return !!aD && (DD.preventDefault(), aD(ED))
            }
          })]
        }()), !1 !== DD.foldGutter && cD.push((0, nD.J)()), !1 !== DD.drawSelection && cD.push((0, vD.r)()), !1 !== DD.dropCursor && cD.push((0, vD.v)()), !1 !== DD.allowMultipleSelections && cD.push(TD.o.allowMultipleSelections.of(!0)), !1 !== DD.indentOnInput && cD.push((0, nD.$)()), !1 !== DD.syntaxHighlighting && cD.push((0, nD.pb)(nD.x, {
          fallback: !0
        })), !1 !== DD.bracketMatching && cD.push((0, nD.q)()), !1 !== DD.closeBrackets && cD.push((0, fE.i)()), !1 !== DD.autocompletion && cD.push((0, fE.d)()), !1 !== DD.rectangularSelection && cD.push((0, vD.U)()), !1 !== ED && cD.push((0, vD.o)()), !1 !== DD.highlightActiveLine && cD.push((0, vD.I)()), !1 !== DD.highlightSelectionMatches && cD.push((0, zE.g)()), DD.tabSize && "number" === typeof DD.tabSize && cD.push(nD.gb.of(" ".repeat(DD.tabSize))), cD.concat([vD.M.of(aD.flat())]).filter(Boolean)
      },
      YE = aD(55552);
    const UE = "#e5c07b",
      pE = "#e06c75",
      gE = "#56b6c2",
      ZE = "#ffffff",
      OE = "#abb2bf",
      dE = "#7d8799",
      Da = "#61afef",
      Ea = "#98c379",
      aa = "#d19a66",
      ca = "#c678dd",
      ma = "#21252b",
      ka = "#2c313a",
      Ta = "#282c34",
      va = "#353a42",
      na = "#3E4451",
      sa = "#528bff",
      Ia = vD.e.theme({
        "&": {
          color: OE,
          backgroundColor: Ta
        },
        ".cm-content": {
          caretColor: sa
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: sa
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: na
        },
        ".cm-panels": {
          backgroundColor: ma,
          color: OE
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
          backgroundColor: Ta,
          color: dE,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: ka
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: va
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: va,
          borderBottomColor: va
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: ka,
            color: OE
          }
        }
      }, {
        dark: !0
      }),
      ua = nD.e.define([{
        tag: YE.j.keyword,
        color: ca
      }, {
        tag: [YE.j.name, YE.j.deleted, YE.j.character, YE.j.propertyName, YE.j.macroName],
        color: pE
      }, {
        tag: [YE.j.function(YE.j.variableName), YE.j.labelName],
        color: Da
      }, {
        tag: [YE.j.color, YE.j.constant(YE.j.name), YE.j.standard(YE.j.name)],
        color: aa
      }, {
        tag: [YE.j.definition(YE.j.name), YE.j.separator],
        color: OE
      }, {
        tag: [YE.j.typeName, YE.j.className, YE.j.number, YE.j.changed, YE.j.annotation, YE.j.modifier, YE.j.self, YE.j.namespace],
        color: UE
      }, {
        tag: [YE.j.operator, YE.j.operatorKeyword, YE.j.url, YE.j.escape, YE.j.regexp, YE.j.link, YE.j.special(YE.j.string)],
        color: gE
      }, {
        tag: [YE.j.meta, YE.j.comment],
        color: dE
      }, {
        tag: YE.j.strong,
        fontWeight: "bold"
      }, {
        tag: YE.j.emphasis,
        fontStyle: "italic"
      }, {
        tag: YE.j.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: YE.j.link,
        color: dE,
        textDecoration: "underline"
      }, {
        tag: YE.j.heading,
        fontWeight: "bold",
        color: pE
      }, {
        tag: [YE.j.atom, YE.j.bool, YE.j.special(YE.j.variableName)],
        color: aa
      }, {
        tag: [YE.j.processingInstruction, YE.j.string, YE.j.inserted],
        color: Ea
      }, {
        tag: YE.j.invalid,
        color: ZE
      }]),
      ya = [Ia, (0, nD.pb)(ua)];
    var Sa = vD.e.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Ca {
      constructor(DD, ED) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = ED, this.timeoutMS = ED, this.callbacks.push(DD)
      }
      My() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var DD = this.callbacks.slice();
          this.callbacks.length = 0, DD.forEach((DD => {
            try {
              DD()
            } catch (ED) {
              console.error("TimeoutLatch callback error:", ED)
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
    class Fa {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(DD) {
        this.latches.add(DD), this.start()
      }
      remove(DD) {
        this.latches.delete(DD), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((DD => {
            DD.My(), DD.isDone && this.remove(DD)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var ja = null,
      Va = TD.e.define(),
      ea = [];

    function ba(DD) {
      var {
        value: ED,
        selection: aD,
        onChange: cD,
        onStatistics: mD,
        onCreateEditor: nD,
        onUpdate: sD,
        extensions: ID = ea,
        autoFocus: uD,
        theme: yD = "light",
        height: SD = null,
        minHeight: CD = null,
        maxHeight: FD = null,
        width: jD = null,
        minWidth: VD = null,
        maxWidth: eD = null,
        placeholder: bD = "",
        editable: WD = !0,
        readOnly: wD = !1,
        indentWithTab: MD = !0,
        basicSetup: AD = !0,
        root: PD,
        initialState: ND
      } = DD, [GD, tD] = (0, kD.useState)(), [KD, HD] = (0, kD.useState)(), [QD, rD] = (0, kD.useState)(), qD = (0, kD.useState)((() => ({
        current: null
      })))[0], BD = (0, kD.useState)((() => ({
        current: null
      })))[0], JD = vD.e.theme({
        "&": {
          height: SD,
          minHeight: CD,
          maxHeight: FD,
          width: jD,
          minWidth: VD,
          maxWidth: eD
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), RD = vD.e.updateListener.of((DD => {
        if (DD.docChanged && "function" === typeof cD && !DD.transactions.some((DD => DD.annotation(Va)))) {
          qD.current ? qD.current.reset() : (qD.current = new Ca((() => {
            if (BD.current) {
              var DD = BD.current;
              BD.current = null, DD()
            }
            qD.current = null
          }), 200), ("undefined" === typeof window ? new Fa : (ja || (ja = new Fa), ja)).add(qD.current));
          var ED = DD.state.doc.toString();
          cD(ED, DD)
        }
        mD && mD((DD => ({
          line: DD.state.doc.lineAt(DD.state.selection.main.from),
          lineCount: DD.state.doc.lines,
          lineBreak: DD.state.lineBreak,
          length: DD.state.doc.length,
          readOnly: DD.state.readOnly,
          tabSize: DD.state.tabSize,
          selection: DD.state.selection,
          selectionAsSingle: DD.state.selection.asSingle().main,
          zy: DD.state.selection.zy,
          selectionCode: DD.state.sliceDoc(DD.state.selection.main.from, DD.state.selection.main.to),
          selections: DD.state.selection.zy.map((ED => DD.state.sliceDoc(ED.from, ED.to))),
          selectedText: DD.state.selection.zy.some((DD => !DD.empty))
        }))(DD))
      })), XD = function(DD) {
        void 0 === DD && (DD = {});
        var {
          indentWithTab: ED = !0,
          editable: aD = !0,
          readOnly: cD = !1,
          theme: mD = "light",
          placeholder: kD = "",
          basicSetup: nD = !0
        } = DD, sD = [];
        switch (ED && sD.unshift(vD.M.of([iE])), nD && ("boolean" === typeof nD ? sD.unshift(hE()) : sD.unshift(hE(nD))), kD && sD.unshift((0, vD.T)(kD)), mD) {
          case "light":
            sD.push(Sa);
            break;
          case "dark":
            sD.push(ya);
            break;
          case "none":
            break;
          default:
            sD.push(mD)
        }
        return !1 === aD && sD.push(vD.e.editable.of(!1)), cD && sD.push(TD.o.readOnly.of(!0)), [...sD]
      }({
        theme: yD,
        editable: WD,
        readOnly: wD,
        placeholder: bD,
        indentWithTab: MD,
        basicSetup: AD
      }), oD = [RD, JD, ...XD];
      return sD && "function" === typeof sD && oD.push(vD.e.updateListener.of(sD)), oD = oD.concat(ID), (0, kD.useLayoutEffect)((() => {
        if (GD && !QD) {
          var DD = {
              doc: ED,
              selection: aD,
              extensions: oD
            },
            cD = ND ? TD.o.fromJSON(ND.json, DD, ND.fields) : TD.o.create(DD);
          if (rD(cD), !KD) {
            var mD = new vD.e({
              state: cD,
              parent: GD,
              root: PD
            });
            HD(mD), nD && nD(mD, cD)
          }
        }
        return () => {
          KD && (rD(void 0), HD(void 0))
        }
      }), [GD, QD]), (0, kD.useEffect)((() => {
        DD.container && tD(DD.container)
      }), [DD.container]), (0, kD.useEffect)((() => () => {
        KD && (KD.destroy(), HD(void 0)), qD.current && (qD.current.cancel(), qD.current = null)
      }), [KD]), (0, kD.useEffect)((() => {
        uD && KD && KD.focus()
      }), [uD, KD]), (0, kD.useEffect)((() => {
        KD && KD.dispatch({
          effects: TD.E.reconfigure.of(oD)
        })
      }), [yD, ID, SD, CD, FD, jD, VD, eD, bD, WD, wD, MD, AD, cD, sD]), (0, kD.useEffect)((() => {
        if (void 0 !== ED) {
          var DD = KD ? KD.state.doc.toString() : "";
          if (KD && ED !== DD) {
            var aD = () => {
              KD && ED !== KD.state.doc.toString() && KD.dispatch({
                changes: {
                  from: 0,
                  to: KD.state.doc.toString().length,
                  insert: ED || ""
                },
                annotations: [Va.of(!0)]
              })
            };
            qD.current && !qD.current.isDone ? BD.current = aD : aD()
          }
        }
      }), [ED, KD]), {
        state: QD,
        setState: rD,
        view: KD,
        setView: HD,
        container: GD,
        setContainer: tD
      }
    }
    var Wa = aD(1435),
      wa = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Ma = (0, kD.forwardRef)(((DD, ED) => {
        var {
          className: aD,
          value: TD = "",
          selection: vD,
          extensions: nD = [],
          onChange: sD,
          onStatistics: ID,
          onCreateEditor: uD,
          onUpdate: yD,
          autoFocus: SD,
          theme: CD = "light",
          height: FD,
          minHeight: jD,
          maxHeight: VD,
          width: eD,
          minWidth: bD,
          maxWidth: WD,
          basicSetup: wD,
          placeholder: MD,
          indentWithTab: AD,
          editable: PD,
          readOnly: ND,
          root: GD,
          initialState: tD
        } = DD, KD = (0, mD.b)(DD, wa), HD = (0, kD.useRef)(null), {
          state: QD,
          view: rD,
          container: qD,
          setContainer: BD
        } = ba({
          root: GD,
          value: TD,
          autoFocus: SD,
          theme: CD,
          height: FD,
          minHeight: jD,
          maxHeight: VD,
          width: eD,
          minWidth: bD,
          maxWidth: WD,
          basicSetup: wD,
          placeholder: MD,
          indentWithTab: AD,
          editable: PD,
          readOnly: ND,
          selection: vD,
          onChange: sD,
          onStatistics: ID,
          onCreateEditor: uD,
          onUpdate: yD,
          extensions: nD,
          initialState: tD
        });
        (0, kD.useImperativeHandle)(ED, (() => ({
          editor: HD.current,
          state: QD,
          view: rD
        })), [HD, qD, QD, rD]);
        var JD = (0, kD.useCallback)((DD => {
          HD.current = DD, BD(DD)
        }), [BD]);
        if ("string" !== typeof TD) throw new Error("value must be typeof string but got " + typeof TD);
        var RD = "string" === typeof CD ? "cm-theme-" + CD : "cm-theme";
        return (0, Wa.jsx)("div", (0, cD.c)({
          ref: JD,
          className: RD + (aD ? " " + aD : "")
        }, KD))
      }));
    Ma.displayName = "CodeMirror";
    const Aa = Ma
  },
  55537: (DD, ED, aD) => {
    function cD() {
      var DD = arguments[0];
      "string" == typeof DD && (DD = document.createElement(DD));
      var ED = 1,
        aD = arguments[1];
      if (aD && "object" == typeof aD && null == aD.nodeType && !Array.isArray(aD)) {
        for (var cD in aD)
          if (Object.prototype.hasOwnProperty.call(aD, cD)) {
            var kD = aD[cD];
            "string" == typeof kD ? DD.setAttribute(cD, kD) : null != kD && (DD[cD] = kD)
          } ED++
      }
      for (; ED < arguments.length; ED++) mD(DD, arguments[ED]);
      return DD
    }

    function mD(DD, ED) {
      if ("string" == typeof ED) DD.appendChild(document.createTextNode(ED));
      else if (null == ED);
      else if (null != ED.nodeType) DD.appendChild(ED);
      else {
        if (!Array.isArray(ED)) throw new RangeError("Unsupported child node: " + ED);
        for (var aD = 0; aD < ED.length; aD++) mD(DD, ED[aD])
      }
    }
    aD.d(ED, {
      e: () => cD
    })
  },
  55528: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD
    });
    const cD = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      mD = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      kD = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class TD {
      constructor(DD, ED) {
        this.rules = [];
        let {
          finish: aD
        } = ED || {};

        function cD(DD) {
          return /^@/.test(DD) ? [DD] : DD.split(/,\s*/)
        }

        function mD(DD, ED, kD, TD) {
          let vD = [],
            nD = /^@(\w+)\b/.exec(DD[0]),
            sD = nD && "keyframes" == nD[1];
          if (nD && null == ED) return kD.push(DD[0] + ";");
          for (let aD in ED) {
            let TD = ED[aD];
            if (/&/.test(aD)) mD(aD.split(/,\s*/).map((ED => DD.map((DD => ED.replace(/&/, DD))))).reduce(((DD, ED) => DD.concat(ED))), TD, kD);
            else if (TD && "object" == typeof TD) {
              if (!nD) throw new RangeError("The value of a property (" + aD + ") should be a primitive value.");
              mD(cD(aD), TD, vD, sD)
            } else null != TD && vD.push(aD.replace(/_.*/, "").replace(/[A-Z]/g, (DD => "-" + DD.toLowerCase())) + ": " + TD + ";")
          }(vD.length || sD) && kD.push((!aD || nD || TD ? DD : DD.map(aD)).join(", ") + " {" + vD.join(" ") + "}")
        }
        for (let kD in DD) mD(cD(kD), DD[kD], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let DD = kD[cD] || 1;
        return kD[cD] = DD + 1, "\u037c" + DD.toString(36)
      }
      static mount(DD, ED, aD) {
        let cD = DD[mD],
          kD = aD && aD.nonce;
        cD ? kD && cD.setNonce(kD) : cD = new nD(DD, kD), cD.mount(Array.isArray(ED) ? ED : [ED], DD)
      }
    }
    let vD = new Map;
    class nD {
      constructor(DD, ED) {
        let aD = DD.ownerDocument || DD,
          cD = aD.defaultView;
        if (!DD.head && DD.adoptedStyleSheets && cD.CSSStyleSheet) {
          let ED = vD.get(aD);
          if (ED) return DD[mD] = ED;
          this.sheet = new cD.CSSStyleSheet, vD.set(aD, this)
        } else this.styleTag = aD.createElement("style"), ED && this.styleTag.setAttribute("nonce", ED);
        this.modules = [], DD[mD] = this
      }
      mount(DD, ED) {
        let aD = this.sheet,
          cD = 0,
          mD = 0;
        for (let kD = 0; kD < DD.length; kD++) {
          let ED = DD[kD],
            TD = this.modules.indexOf(ED);
          if (TD < mD && TD > -1 && (this.modules.splice(TD, 1), mD--, TD = -1), -1 == TD) {
            if (this.modules.splice(mD++, 0, ED), aD)
              for (let DD = 0; DD < ED.rules.length; DD++) aD.insertRule(ED.rules[DD], cD++)
          } else {
            for (; mD < TD;) cD += this.modules[mD++].rules.length;
            cD += ED.rules.length, mD++
          }
        }
        if (aD) ED.adoptedStyleSheets.indexOf(this.sheet) < 0 && (ED.adoptedStyleSheets = [this.sheet, ...ED.adoptedStyleSheets]);
        else {
          let DD = "";
          for (let ED = 0; ED < this.modules.length; ED++) DD += this.modules[ED].getRules() + "\n";
          this.styleTag.textContent = DD;
          let aD = ED.head || ED;
          this.styleTag.parentNode != aD && aD.insertBefore(this.styleTag, aD.firstChild)
        }
      }
      setNonce(DD) {
        this.styleTag && this.styleTag.getAttribute("nonce") != DD && this.styleTag.setAttribute("nonce", DD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);