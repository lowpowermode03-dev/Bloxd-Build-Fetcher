export const id = 157;
export const ids = [157, 710];
export const modules = {
  10579: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => vi
    });
    var ei = Ui(2013),
      Ri = Ui(1939),
      Wi = Ui(1470),
      mi = Ui(10586),
      li = Ui(10554),
      Gi = Ui(8208),
      Ii = Ui(1366);

    function vi() {
      const {
        t: ii
      } = (0, Wi.H)(), ui = (0, ei.useNavigatePreserveSearch)();
      return (0, li.d)(), (0, Ii.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, Ii.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, Ii.jsx)(Ri.b, {
            onClick: () => {
              ui(Gi.Z)
            },
            children: ii("shaderPackListing:backToPacks")
          })
        }), (0, Ii.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: ii("shaderPackListing:publishTitle")
        }), (0, Ii.jsx)(mi.ShaderPackPublishForm, {
          existing: null,
          onPublished: ii => {
            ui((0, Gi.cb)(ii.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  10660: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      g: () => Wi
    });
    var ei = Ui(45);
    const Ri = "shaderPack";
    async function Wi() {
      var ii;
      let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ii = await ei.g.getItem(Ri, ui)) && void 0 !== ii ? ii : null
    }
  },
  8339: (ii, ui, Ui) => {
    var ei = Ui(8345);

    function Ri() {}

    function Wi() {}
    Wi.resetWarningCache = Ri, ii.exports = function() {
      function ii(ii, ui, Ui, Ri, Wi, mi) {
        if (mi !== ei) {
          var li = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw li.name = "Invariant Violation", li
        }
      }

      function ui() {
        return ii
      }
      ii.isRequired = ii;
      var Ui = {
        array: ii,
        bigint: ii,
        bool: ii,
        func: ii,
        number: ii,
        object: ii,
        string: ii,
        symbol: ii,
        any: ii,
        arrayOf: ui,
        element: ii,
        elementType: ii,
        instanceOf: ui,
        node: ii,
        objectOf: ui,
        oneOf: ui,
        oneOfType: ui,
        shape: ui,
        exact: ui,
        checkPropTypes: Wi,
        resetWarningCache: Ri
      };
      return Ui.PropTypes = Ui, Ui
    }
  },
  8330: (ii, ui, Ui) => {
    ii.exports = Ui(8339)()
  },
  8345: ii => {
    ii.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);