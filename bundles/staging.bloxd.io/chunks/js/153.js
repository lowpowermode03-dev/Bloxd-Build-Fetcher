export const id = 153;
export const ids = [153, 709];
export const modules = {
  10074: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => uI
    });
    var AI = eI(1921),
      XI = eI(1853),
      aI = eI(1438),
      KI = eI(10083),
      SI = eI(10056),
      fI = eI(7748),
      GI = eI(1336);

    function uI() {
      const {
        t: II
      } = (0, aI.C)(), LI = (0, AI.useNavigatePreserveSearch)();
      return (0, SI.b)(), (0, GI.jsxs)("div", {
        className: "ShaderPackPublishPage AnimFadeIn",
        children: [(0, GI.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, GI.jsx)(XI.e, {
            onClick: () => {
              LI(fI.V)
            },
            children: II("shaderPackListing:backToPacks")
          })
        }), (0, GI.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: II("shaderPackListing:publishTitle")
        }), (0, GI.jsx)(KI.ShaderPackPublishForm, {
          existing: null,
          onPublished: II => {
            LI((0, fI._)(II.packId), {
              replace: !0
            })
          }
        })]
      })
    }
  },
  10150: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      g: () => aI
    });
    var AI = eI(42);
    const XI = "shaderPack";
    async function aI() {
      var II;
      let LI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (II = await AI.d.getItem(XI, LI)) && void 0 !== II ? II : null
    }
  },
  7876: (II, LI, eI) => {
    var AI = eI(7884);

    function XI() {}

    function aI() {}
    aI.resetWarningCache = XI, II.exports = function() {
      function II(II, LI, eI, XI, aI, KI) {
        if (KI !== AI) {
          var SI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw SI.name = "Invariant Violation", SI
        }
      }

      function LI() {
        return II
      }
      II.isRequired = II;
      var eI = {
        array: II,
        bigint: II,
        bool: II,
        func: II,
        number: II,
        object: II,
        string: II,
        symbol: II,
        any: II,
        arrayOf: LI,
        element: II,
        elementType: II,
        instanceOf: LI,
        node: II,
        objectOf: LI,
        oneOf: LI,
        oneOfType: LI,
        shape: LI,
        exact: LI,
        checkPropTypes: aI,
        resetWarningCache: XI
      };
      return eI.PropTypes = eI, eI
    }
  },
  7870: (II, LI, eI) => {
    II.exports = eI(7876)()
  },
  7884: II => {
    II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);