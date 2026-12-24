/*! For license information please see 4rici8.342.a0ce6d77.chunk.js.LICENSE.txt */
export const id = 342;
export const ids = [342];
export const modules = {
    43907: (ii, ui, Ui) => {
        Ui.r(ui), Ui.d(ui, {
          ActionCodeOperation: () => Pi,
          ActionCodeURL: () => Cu,
          AuthCredential: () => ou,
          AuthErrorCodes: () => zi,
          EmailAuthCredential: () => Ju,
          EmailAuthProvider: () => uU,
          FacebookAuthProvider: () => WU,
          FactorId: () => Gi,
          GithubAuthProvider: () => lU,
          GoogleAuthProvider: () => mU,
          OAuthCredential: () => Bu,
          OAuthProvider: () => RU,
          OperationType: () => Si,
          PhoneAuthCredential: () => Lu,
          PhoneAuthProvider: () => eR,
          PhoneMultiFactorGenerator: () => UW,
          ProviderId: () => Ii,
          RecaptchaVerifier: () => Be,
          SAMLAuthProvider: () => IU,
          SignInMethod: () => vi,
          TotpMultiFactorGenerator: () => eW,
          TotpSecret: () => WW,
          TwitterAuthProvider: () => vU,
          applyActionCode: () => EU,
          beforeAuthStateChanged: () => me,
          browserLocalPersistence: () => Oe,
          browserPopupRedirectResolver: () => CR,
          browserSessionPersistence: () => Te,
          checkActionCode: () => fU,
          confirmPasswordReset: () => HU,
          connectAuthEmulator: () => yu,
          createUserWithEmailAndPassword: () => yU,
          debugErrorMap: () => Zi,
          deleteUser: () => Se,
          fetchSignInMethodsForEmail: () => xU,
          getAdditionalUserInfo: () => Ue,
          getAuth: () => DW,
          getIdToken: () => bi,
          getIdTokenResult: () => Ji,
          getMultiFactorResolver: () => Ze,
          getRedirectResult: () => hR,
          inMemoryPersistence: () => Iu,
          indexedDBLocalPersistence: () => ce,
          initializeAuth: () => Nu,
          initializeRecaptchaConfig: () => Re,
          isSignInWithEmailLink: () => oU,
          linkWithCredential: () => qU,
          linkWithPhoneNumber: () => Ce,
          linkWithPopup: () => DR,
          linkWithRedirect: () => qR,
          multiFactor: () => ze,
          onAuthStateChanged: () => le,
          onIdTokenChanged: () => We,
          parseActionCodeURL: () => iU,
          prodErrorMap: () => Xi,
          reauthenticateWithCredential: () => hU,
          reauthenticateWithPhoneNumber: () => iR,
          reauthenticateWithPopup: () => PR,
          reauthenticateWithRedirect: () => TR,
          reload: () => Uu,
          sendEmailVerification: () => aU,
          sendPasswordResetEmail: () => VU,
          sendSignInLinkToEmail: () => cU,
          setPersistence: () => ee,
          signInAnonymously: () => ZU,
          signInWithCredential: () => TU,
          signInWithCustomToken: () => gU,
          signInWithEmailAndPassword: () => KU,
          signInWithEmailLink: () => FU,
          signInWithPhoneNumber: () => Le,
          signInWithPopup: () => SR,
          signInWithRedirect: () => tR,
          signOut: () => ve,
          unlink: () => YU,
          updateCurrentUser: () => Ie,
          updateEmail: () => bU,
          updatePassword: () => JU,
          updatePhoneNumber: () => UR,
          updateProfile: () => MU,
          useDeviceLanguage: () => Ge,
          verifyBeforeUpdateEmail: () => AU,
          verifyPasswordResetCode: () => NU
        });
        var ei = Ui(43890),
          Ri = Ui(43879);

        function Wi(ii, ui) {
          var Ui = {};
          for (var ei in ii) Object.prototype.hasOwnProperty.call(ii, ei) && ui.indexOf(ei) < 0 && (Ui[ei] = ii[ei]);
          if (null != ii && "function" === typeof Object.getOwnPropertySymbols) {
            var Ri = 0;
            for (ei = Object.getOwnPropertySymbols(ii); Ri < ei.length; Ri++) ui.indexOf(ei[Ri]) < 0 && Object.prototype.propertyIsEnumerable.call(ii, ei[Ri]) && (Ui[ei[Ri]] = ii[ei[Ri]])
          }
          return Ui
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var mi = Ui(43897),
          li = Ui(43888);
        const Gi = {
            PHONE: "phone",
            TOTP: "totp"
          },
          Ii = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          vi = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Si = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          Pi = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Di() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Zi = function() {
            return {
              "admin-restricted-operation": "This operation is restricted to administrators only.",
              "argument-error": "",
              "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
              "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
              "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
              "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
              "cordova-not-ready": "Cordova framework is not ready.",
              "cors-unsupported": "This browser is not supported.",
              "credential-already-in-use": "This credential is already associated with a different user account.",
              "custom-token-mismatch": "The custom token corresponds to a different audience.",
              "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
              "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.",
              "dynamic-link-not-activated": "Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.",
              "email-change-needs-verification": "Multi-factor users must always have a verified email.",
              "email-already-in-use": "The email address is already in use by another account.",
              "emulator-config-failed": 'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',
              "expired-action-code": "The action code has expired.",
              "cancelled-popup-request": "This operation has been cancelled due to another conflicting popup being opened.",
              "internal-error": "An internal AuthError has occurred.",
              "invalid-app-credential": "The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.",
              "invalid-app-id": "The mobile app identifier is not registed for the current project.",
              "invalid-user-token": "This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.",
              "invalid-auth-event": "An internal AuthError has occurred.",
              "invalid-verification-code": "The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.",
              "invalid-continue-uri": "The continue URL provided in the request is invalid.",
              "invalid-cordova-configuration": "The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.",
              "invalid-custom-token": "The custom token format is incorrect. Please check the documentation.",
              "invalid-dynamic-link-domain": "The provided dynamic link domain is not configured or authorized for the current project.",
              "invalid-email": "The email address is badly formatted.",
              "invalid-emulator-scheme": "Emulator URL must start with a valid scheme (http:// or https://).",
              "invalid-api-key": "Your API key is invalid, please check you have copied it correctly.",
              "invalid-cert-hash": "The SHA-1 certificate hash provided is invalid.",
              "invalid-credential": "The supplied auth credential is malformed or has expired.",
              "invalid-message-payload": "The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.",
              "invalid-multi-factor-session": "The request does not contain a valid proof of first factor successful sign-in.",
              "invalid-oauth-provider": "EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.",
              "invalid-oauth-client-id": "The OAuth client ID provided is either invalid or does not match the specified API key.",
              "unauthorized-domain": "This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.",
              "invalid-action-code": "The action code is invalid. This can happen if the code is malformed, expired, or has already been used.",
              "wrong-password": "The password is invalid or the user does not have a password.",
              "invalid-persistence-type": "The specified persistence type is invalid. It can only be local, session or none.",
              "invalid-phone-number": "The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].",
              "invalid-provider-id": "The specified provider ID is invalid.",
              "invalid-recipient-email": "The email corresponding to this action failed to send as the provided recipient email address is invalid.",
              "invalid-sender": "The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.",
              "invalid-verification-id": "The verification ID used to create the phone auth credential is invalid.",
              "invalid-tenant-id": "The Auth instance's tenant ID is invalid.",
              "login-blocked": "Login blocked by user-provided method: {$originalMessage}",
              "missing-android-pkg-name": "An Android Package Name must be provided if the Android App is required to be installed.",
              "auth-domain-config-required": "Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.",
              "missing-app-credential": "The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.",
              "missing-verification-code": "The phone auth credential was created with an empty SMS verification code.",
              "missing-continue-uri": "A continue URL must be provided in the request.",
              "missing-iframe-start": "An internal AuthError has occurred.",
              "missing-ios-bundle-id": "An iOS Bundle ID must be provided if an App Store ID is provided.",
              "missing-or-invalid-nonce": "The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.",
              "missing-password": "A non-empty password must be provided",
              "missing-multi-factor-info": "No second factor identifier is provided.",
              "missing-multi-factor-session": "The request is missing proof of first factor successful sign-in.",
              "missing-phone-number": "To send verification codes, provide a phone number for the recipient.",
              "missing-verification-id": "The phone auth credential was created with an empty verification ID.",
              "app-deleted": "This instance of FirebaseApp has been deleted.",
              "multi-factor-info-not-found": "The user does not have a second factor matching the identifier provided.",
              "multi-factor-auth-required": "Proof of ownership of a second factor is required to complete sign-in.",
              "account-exists-with-different-credential": "An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.",
              "network-request-failed": "A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.",
              "no-auth-event": "An internal AuthError has occurred.",
              "no-such-provider": "User was not linked to an account with the given provider.",
              "null-user": "A null user object was provided as the argument for an operation which requires a non-null user object.",
              "operation-not-allowed": "The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.",
              "operation-not-supported-in-this-environment": 'This operation is not supported in the environment this application is running on. "location.protocol" must be http, https or chrome-extension and web storage must be enabled.',
              "popup-blocked": "Unable to establish a connection with the popup. It may have been blocked by the browser.",
              "popup-closed-by-user": "The popup has been closed by the user before finalizing the operation.",
              "provider-already-linked": "User can only be linked to one identity for the given provider.",
              "quota-exceeded": "The project's quota for this operation has been exceeded.",
              "redirect-cancelled-by-user": "The redirect operation has been cancelled by the user before finalizing.",
              "redirect-operation-pending": "A redirect sign-in operation is already pending.",
              "rejected-credential": "The request contains malformed or mismatching credentials.",
              "second-factor-already-in-use": "The second factor is already enrolled on this account.",
              "maximum-second-factor-count-exceeded": "The maximum allowed number of second factors on a user has been exceeded.",
              "tenant-id-mismatch": "The provided tenant ID does not match the Auth instance's tenant ID",
              timeout: "The operation has timed out.",
              "user-token-expired": "The user's credential is no longer valid. The user must sign in again.",
              "too-many-requests": "We have blocked all requests from this device due to unusual activity. Try again later.",
              "unauthorized-continue-uri": "The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.",
              "unsupported-first-factor": "Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.",
              "unsupported-persistence-type": "The current environment does not support the specified persistence type.",
              "unsupported-tenant-operation": "This operation is not supported in a multi-tenant context.",
              "unverified-email": "The operation requires a verified email.",
              "user-cancelled": "The user did not grant your application the permissions it requested.",
              "user-not-found": "There is no user record corresponding to this identifier. The user may have been deleted.",
              "user-disabled": "The user account has been disabled by an administrator.",
              "user-mismatch": "The supplied credentials do not correspond to the previously signed in user.",
              "user-signed-out": "",
              "weak-password": "The password must be 6 characters long or more.",
              "web-storage-unsupported": "This browser is not supported or 3rd party cookies and data may be disabled.",
              "already-initialized": "initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.",
              "missing-recaptcha-token": "The reCAPTCHA token is missing when sending request to the backend.",
              "invalid-recaptcha-token": "The reCAPTCHA token is invalid when sending request to the backend.",
              "invalid-recaptcha-action": "The reCAPTCHA action is invalid when sending request to the backend.",
              "recaptcha-not-enabled": "reCAPTCHA Enterprise integration is not enabled for this project.",
              "missing-client-type": "The reCAPTCHA client type is missing when sending request to the backend.",
              "missing-recaptcha-version": "The reCAPTCHA version is missing when sending request to the backend.",
              "invalid-req-type": "Invalid request parameters.",
              "invalid-recaptcha-version": "The reCAPTCHA version is invalid when sending request to the backend."
            }
          },
          Xi = Di,
          Qi = new ei.d("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          zi = {
            ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
            ARGUMENT_ERROR: "auth/argument-error",
            APP_NOT_AUTHORIZED: "auth/app-not-authorized",
            APP_NOT_INSTALLED: "auth/app-not-installed",
            CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
            CODE_EXPIRED: "auth/code-expired",
            CORDOVA_NOT_READY: "auth/cordova-not-ready",
            CORS_UNSUPPORTED: "auth/cors-unsupported",
            CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
            CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
            CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
            DEPENDENT_SDK_INIT_BEFORE_AUTH: "auth/dependent-sdk-initialized-before-auth",
            DYNAMIC_LINK_NOT_ACTIVATED: "auth/dynamic-link-not-activated",
            EMAIL_CHANGE_NEEDS_VERIFICATION: "auth/email-change-needs-verification",
            EMAIL_EXISTS: "auth/email-already-in-use",
            EMULATOR_CONFIG_FAILED: "auth/emulator-config-failed",
            EXPIRED_OOB_CODE: "auth/expired-action-code",
            EXPIRED_POPUP_REQUEST: "auth/cancelled-popup-request",
            INTERNAL_ERROR: "auth/internal-error",
            INVALID_API_KEY: "auth/invalid-api-key",
            INVALID_APP_CREDENTIAL: "auth/invalid-app-credential",
            INVALID_APP_ID: "auth/invalid-app-id",
            INVALID_AUTH: "auth/invalid-user-token",
            INVALID_AUTH_EVENT: "auth/invalid-auth-event",
            INVALID_CERT_HASH: "auth/invalid-cert-hash",
            INVALID_CODE: "auth/invalid-verification-code",
            INVALID_CONTINUE_URI: "auth/invalid-continue-uri",
            INVALID_CORDOVA_CONFIGURATION: "auth/invalid-cordova-configuration",
            INVALID_CUSTOM_TOKEN: "auth/invalid-custom-token",
            INVALID_DYNAMIC_LINK_DOMAIN: "auth/invalid-dynamic-link-domain",
            INVALID_EMAIL: "auth/invalid-email",
            INVALID_EMULATOR_SCHEME: "auth/invalid-emulator-scheme",
            INVALID_IDP_RESPONSE: "auth/invalid-credential",
            INVALID_MESSAGE_PAYLOAD: "auth/invalid-message-payload",
            INVALID_MFA_SESSION: "auth/invalid-multi-factor-session",
            INVALID_OAUTH_CLIENT_ID: "auth/invalid-oauth-client-id",
            INVALID_OAUTH_PROVIDER: "auth/invalid-oauth-provider",
            INVALID_OOB_CODE: "auth/invalid-action-code",
            INVALID_ORIGIN: "auth/unauthorized-domain",
            INVALID_PASSWORD: "auth/wrong-password",
            INVALID_PERSISTENCE: "auth/invalid-persistence-type",
            INVALID_PHONE_NUMBER: "auth/invalid-phone-number",
            INVALID_PROVIDER_ID: "auth/invalid-provider-id",
            INVALID_RECIPIENT_EMAIL: "auth/invalid-recipient-email",
            INVALID_SENDER: "auth/invalid-sender",
            INVALID_SESSION_INFO: "auth/invalid-verification-id",
            INVALID_TENANT_ID: "auth/invalid-tenant-id",
            MFA_INFO_NOT_FOUND: "auth/multi-factor-info-not-found",
            MFA_REQUIRED: "auth/multi-factor-auth-required",
            MISSING_ANDROID_PACKAGE_NAME: "auth/missing-android-pkg-name",
            MISSING_APP_CREDENTIAL: "auth/missing-app-credential",
            MISSING_AUTH_DOMAIN: "auth/auth-domain-config-required",
            MISSING_CODE: "auth/missing-verification-code",
            MISSING_CONTINUE_URI: "auth/missing-continue-uri",
            MISSING_IFRAME_START: "auth/missing-iframe-start",
            MISSING_IOS_BUNDLE_ID: "auth/missing-ios-bundle-id",
            MISSING_OR_INVALID_NONCE: "auth/missing-or-invalid-nonce",
            MISSING_MFA_INFO: "auth/missing-multi-factor-info",
            MISSING_MFA_SESSION: "auth/missing-multi-factor-session",
            MISSING_PHONE_NUMBER: "auth/missing-phone-number",
            MISSING_SESSION_INFO: "auth/missing-verification-id",
            MODULE_DESTROYED: "auth/app-deleted",
            NEED_CONFIRMATION: "auth/account-exists-with-different-credential",
            NETWORK_REQUEST_FAILED: "auth/network-request-failed",
            NULL_USER: "auth/null-user",
            NO_AUTH_EVENT: "auth/no-auth-event",
            NO_SUCH_PROVIDER: "auth/no-such-provider",
            OPERATION_NOT_ALLOWED: "auth/operation-not-allowed",
            OPERATION_NOT_SUPPORTED: "auth/operation-not-supported-in-this-environment",
            POPUP_BLOCKED: "auth/popup-blocked",
            POPUP_CLOSED_BY_USER: "auth/popup-closed-by-user",
            PROVIDER_ALREADY_LINKED: "auth/provider-already-linked",
            QUOTA_EXCEEDED: "auth/quota-exceeded",
            REDIRECT_CANCELLED_BY_USER: "auth/redirect-cancelled-by-user",
            REDIRECT_OPERATION_PENDING: "auth/redirect-operation-pending",
            REJECTED_CREDENTIAL: "auth/rejected-credential",
            SECOND_FACTOR_ALREADY_ENROLLED: "auth/second-factor-already-in-use",
            SECOND_FACTOR_LIMIT_EXCEEDED: "auth/maximum-second-factor-count-exceeded",
            TENANT_ID_MISMATCH: "auth/tenant-id-mismatch",
            TIMEOUT: "auth/timeout",
            TOKEN_EXPIRED: "auth/user-token-expired",
            TOO_MANY_ATTEMPTS_TRY_LATER: "auth/too-many-requests",
            UNAUTHORIZED_DOMAIN: "auth/unauthorized-continue-uri",
            UNSUPPORTED_FIRST_FACTOR: "auth/unsupported-first-factor",
            UNSUPPORTED_PERSISTENCE: "auth/unsupported-persistence-type",
            UNSUPPORTED_TENANT_OPERATION: "auth/unsupported-tenant-operation",
            UNVERIFIED_EMAIL: "auth/unverified-email",
            USER_CANCELLED: "auth/user-cancelled",
            USER_DELETED: "auth/user-not-found",
            USER_DISABLED: "auth/user-disabled",
            USER_MISMATCH: "auth/user-mismatch",
            USER_SIGNED_OUT: "auth/user-signed-out",
            WEAK_PASSWORD: "auth/weak-password",
            WEB_STORAGE_UNSUPPORTED: "auth/web-storage-unsupported",
            ALREADY_INITIALIZED: "auth/already-initialized",
            RECAPTCHA_NOT_ENABLED: "auth/recaptcha-not-enabled",
            MISSING_RECAPTCHA_TOKEN: "auth/missing-recaptcha-token",
            INVALID_RECAPTCHA_TOKEN: "auth/invalid-recaptcha-token",
            INVALID_RECAPTCHA_ACTION: "auth/invalid-recaptcha-action",
            MISSING_CLIENT_TYPE: "auth/missing-client-type",
            MISSING_RECAPTCHA_VERSION: "auth/missing-recaptcha-version",
            INVALID_RECAPTCHA_VERSION: "auth/invalid-recaptcha-version",
            INVALID_REQ_TYPE: "auth/invalid-req-type"
          },
          Yi = new mi.g("@firebase/auth");

        function di(ii) {
          if (Yi.logLevel <= mi.c.ERROR) {
            for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
            Yi.error(`Auth (${Ri.d}): ${ii}`, ...Ui)
          }
        }

        function si(ii) {
          for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
          throw qi(ii, ...Ui)
        }

        function Oi(ii) {
          for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
          return qi(ii, ...Ui)
        }

        function ti(ii, ui, Ui) {
          const Ri = Object.assign(Object.assign({}, Xi()), {
            [ui]: Ui
          });
          return new ei.d("auth", "Firebase", Ri).create(ui, {
            appName: ii.name
          })
        }

        function Ti(ii, ui, Ui) {
          if (!(ui instanceof Ui)) throw Ui.name !== ui.constructor.name && si(ii, "argument-error"), ti(ii, "argument-error", `Type of ${ui.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function qi(ii) {
          for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
          if ("string" !== typeof ii) {
            const ui = Ui[0],
              ei = [...Ui.slice(1)];
            return ei[0] && (ei[0].appName = ii.name), ii._errorFactory.create(ui, ...ei)
          }
          return Qi.create(ii, ...Ui)
        }

        function gi(ii, ui) {
          if (!ii) {
            for (var Ui = arguments.length, ei = new Array(Ui > 2 ? Ui - 2 : 0), Ri = 2; Ri < Ui; Ri++) ei[Ri - 2] = arguments[Ri];
            throw qi(ui, ...ei)
          }
        }

        function ri(ii) {
          const ui = "INTERNAL ASSERTION FAILED: " + ii;
          throw di(ui), new Error(ui)
        }

        function ki(ii, ui) {
          ii || ri(ui)
        }

        function ji() {
          var ii;
          return "undefined" !== typeof self && (null === (ii = self.location) || void 0 === ii ? void 0 : ii.href) || ""
        }

        function ni() {
          return "http:" === Vi() || "https:" === Vi()
        }

        function Vi() {
          var ii;
          return "undefined" !== typeof self && (null === (ii = self.location) || void 0 === ii ? void 0 : ii.protocol) || null
        }
        class Hi {
          constructor(ii, ui) {
            this.shortDelay = ii, this.longDelay = ui, ki(ui > ii, "Short delay should be less than long delay!"), this.isMobile = (0, ei.V)() || (0, ei.Y)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (ni() || (0, ei.N)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function Ei(ii, ui) {
          ki(ii.emulator, "Emulator should always be set here");
          const {
            url: Ui
          } = ii.emulator;
          return ui ? `${Ui}${ui.startsWith("/")?ui.slice(1):ui}` : Ui
        }
        class fi {
          static initialize(ii, ui, Ui) {
            this.fetchImpl = ii, ui && (this.headersImpl = ui), Ui && (this.responseImpl = Ui)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void ri("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void ri("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void ri("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Ni = {
            CREDENTIAL_MISMATCH: "custom-token-mismatch",
            MISSING_CUSTOM_TOKEN: "internal-error",
            INVALID_IDENTIFIER: "invalid-email",
            MISSING_CONTINUE_URI: "internal-error",
            INVALID_PASSWORD: "wrong-password",
            MISSING_PASSWORD: "missing-password",
            EMAIL_EXISTS: "email-already-in-use",
            PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
            INVALID_IDP_RESPONSE: "invalid-credential",
            INVALID_PENDING_TOKEN: "invalid-credential",
            FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
            MISSING_REQ_TYPE: "internal-error",
            EMAIL_NOT_FOUND: "user-not-found",
            RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
            EXPIRED_OOB_CODE: "expired-action-code",
            INVALID_OOB_CODE: "invalid-action-code",
            MISSING_OOB_CODE: "internal-error",
            CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "requires-recent-login",
            INVALID_ID_TOKEN: "invalid-user-token",
            TOKEN_EXPIRED: "user-token-expired",
            USER_NOT_FOUND: "user-token-expired",
            TOO_MANY_ATTEMPTS_TRY_LATER: "too-many-requests",
            INVALID_CODE: "invalid-verification-code",
            INVALID_SESSION_INFO: "invalid-verification-id",
            INVALID_TEMPORARY_PROOF: "invalid-credential",
            MISSING_SESSION_INFO: "missing-verification-id",
            SESSION_EXPIRED: "code-expired",
            MISSING_ANDROID_PACKAGE_NAME: "missing-android-pkg-name",
            UNAUTHORIZED_DOMAIN: "unauthorized-continue-uri",
            INVALID_OAUTH_CLIENT_ID: "invalid-oauth-client-id",
            ADMIN_ONLY_OPERATION: "admin-restricted-operation",
            INVALID_MFA_PENDING_CREDENTIAL: "invalid-multi-factor-session",
            MFA_ENROLLMENT_NOT_FOUND: "multi-factor-info-not-found",
            MISSING_MFA_ENROLLMENT_ID: "missing-multi-factor-info",
            MISSING_MFA_PENDING_CREDENTIAL: "missing-multi-factor-session",
            SECOND_FACTOR_EXISTS: "second-factor-already-in-use",
            SECOND_FACTOR_LIMIT_EXCEEDED: "maximum-second-factor-count-exceeded",
            BLOCKING_FUNCTION_ERROR_RESPONSE: "internal-error",
            RECAPTCHA_NOT_ENABLED: "recaptcha-not-enabled",
            MISSING_RECAPTCHA_TOKEN: "missing-recaptcha-token",
            INVALID_RECAPTCHA_TOKEN: "invalid-recaptcha-token",
            INVALID_RECAPTCHA_ACTION: "invalid-recaptcha-action",
            MISSING_CLIENT_TYPE: "missing-client-type",
            MISSING_RECAPTCHA_VERSION: "missing-recaptcha-version",
            INVALID_RECAPTCHA_VERSION: "invalid-recaptcha-version",
            INVALID_REQ_TYPE: "invalid-req-type"
          },
          yi = new Hi(3e4, 6e4);

        function Ki(ii, ui) {
          return ii.tenantId && !ui.tenantId ? Object.assign(Object.assign({}, ui), {
            tenantId: ii.tenantId
          }) : ui
        }
        async function ci(ii, ui, Ui, Ri) {
          return oi(ii, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Wi = {},
              mi = {};
            Ri && ("GET" === ui ? mi = Ri : Wi = {
              body: JSON.stringify(Ri)
            });
            const li = (0, ei.$)(Object.assign({
                key: ii.config.apiKey
              }, mi)).slice(1),
              Gi = await ii._getAdditionalHeaders();
            return Gi["Content-Type"] = "application/json", ii.languageCode && (Gi["X-Firebase-Locale"] = ii.languageCode), fi.fetch()(xi(ii, ii.config.apiHost, Ui, li), Object.assign({
              method: ui,
              headers: Gi,
              referrerPolicy: "no-referrer"
            }, Wi))
          }))
        }
        async function oi(ii, ui, Ui) {
          ii._canInitEmulator = !1;
          const Ri = Object.assign(Object.assign({}, Ni), ui);
          try {
            const ui = new ai(ii),
              ei = await Promise.race([Ui(), ui.promise]);
            ui.clearNetworkTimeout();
            const Wi = await ei.json();
            if ("needConfirmation" in Wi) throw Ai(ii, "account-exists-with-different-credential", Wi);
            if (ei.ok && !("errorMessage" in Wi)) return Wi;
            {
              const ui = ei.ok ? Wi.errorMessage : Wi.error.message,
                [Ui, mi] = ui.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === Ui) throw Ai(ii, "credential-already-in-use", Wi);
              if ("EMAIL_EXISTS" === Ui) throw Ai(ii, "email-already-in-use", Wi);
              if ("USER_DISABLED" === Ui) throw Ai(ii, "user-disabled", Wi);
              const li = Ri[Ui] || Ui.toLowerCase().replace(/[_\s]+/g, "-");
              if (mi) throw ti(ii, li, mi);
              si(ii, li)
            }
          } catch (Wi) {
            if (Wi instanceof ei.g) throw Wi;
            si(ii, "network-request-failed", {
              message: String(Wi)
            })
          }
        }
        async function Fi(ii, ui, Ui, ei) {
          let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Wi = await ci(ii, ui, Ui, ei, Ri);
          return "mfaPendingCredential" in Wi && si(ii, "multi-factor-auth-required", {
            _serverResponse: Wi
          }), Wi
        }

        function xi(ii, ui, Ui, ei) {
          const Ri = `${ui}${Ui}?${ei}`;
          return ii.config.emulator ? Ei(ii.config, Ri) : `${ii.config.apiScheme}://${Ri}`
        }
        class ai {
          constructor(ii) {
            this.auth = ii, this.timer = null, this.promise = new Promise(((ii, ui) => {
              this.timer = setTimeout((() => ui(Oi(this.auth, "network-request-failed"))), yi.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function Ai(ii, ui, Ui) {
          const ei = {
            appName: ii.name
          };
          Ui.email && (ei.email = Ui.email), Ui.phoneNumber && (ei.phoneNumber = Ui.phoneNumber);
          const Ri = Oi(ii, ui, ei);
          return Ri.customData._tokenResponse = Ui, Ri
        }

        function Mi(ii) {
          if (ii) try {
            const ui = new Date(Number(ii));
            if (!isNaN(ui.getTime())) return ui.toUTCString()
          } catch (ui) {}
        }

        function bi(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, ei.H)(ii).getIdToken(ui)
        }
        async function Ji(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const Ui = (0, ei.H)(ii),
            Ri = await Ui.getIdToken(ui),
            Wi = Bi(Ri);
          gi(Wi && Wi.exp && Wi.auth_time && Wi.iat, Ui.auth, "internal-error");
          const mi = "object" === typeof Wi.firebase ? Wi.firebase : void 0,
            li = null === mi || void 0 === mi ? void 0 : mi.sign_in_provider;
          return {
            claims: Wi,
            token: Ri,
            authTime: Mi(wi(Wi.auth_time)),
            issuedAtTime: Mi(wi(Wi.iat)),
            expirationTime: Mi(wi(Wi.exp)),
            signInProvider: li || null,
            signInSecondFactor: (null === mi || void 0 === mi ? void 0 : mi.sign_in_second_factor) || null
          }
        }

        function wi(ii) {
          return 1e3 * Number(ii)
        }

        function Bi(ii) {
          const [ui, Ui, Ri] = ii.split(".");
          if (void 0 === ui || void 0 === Ui || void 0 === Ri) return di("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const ii = (0, ei.k)(Ui);
            return ii ? JSON.parse(ii) : (di("Failed to decode base64 JWT payload"), null)
          } catch (Wi) {
            return di("Caught error parsing JWT payload as JSON", null === Wi || void 0 === Wi ? void 0 : Wi.toString()), null
          }
        }
        async function Li(ii, ui) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return ui;
          try {
            return await ui
          } catch (Ui) {
            throw Ui instanceof ei.g && function(ii) {
              let {
                code: ui
              } = ii;
              return "auth/user-disabled" === ui || "auth/user-token-expired" === ui
            }(Ui) && ii.auth.currentUser === ii && await ii.auth.signOut(), Ui
          }
        }
        class Ci {
          constructor(ii) {
            this.user = ii, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(ii) {
            var ui;
            if (ii) {
              const ii = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), ii
            } {
              this.errorBackoff = 3e4;
              const ii = (null !== (ui = this.user.stsTokenManager.expirationTime) && void 0 !== ui ? ui : 0) - Date.now() - 3e5;
              return Math.max(0, ii)
            }
          }
          schedule() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const ui = this.getInterval(ii);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), ui)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (ii) {
              return void("auth/network-request-failed" === (null === ii || void 0 === ii ? void 0 : ii.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class iu {
          constructor(ii, ui) {
            this.createdAt = ii, this.lastLoginAt = ui, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Mi(this.lastLoginAt), this.creationTime = Mi(this.createdAt)
          }
          _copy(ii) {
            this.createdAt = ii.createdAt, this.lastLoginAt = ii.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function uu(ii) {
          var ui;
          const Ui = ii.auth,
            ei = await ii.getIdToken(),
            Ri = await Li(ii, async function(ii, ui) {
              return ci(ii, "POST", "/v1/accounts:lookup", ui)
            }(Ui, {
              idToken: ei
            }));
          gi(null === Ri || void 0 === Ri ? void 0 : Ri.users.length, Ui, "internal-error");
          const mi = Ri.users[0];
          ii._notifyReloadListener(mi);
          const li = (null === (ui = mi.providerUserInfo) || void 0 === ui ? void 0 : ui.length) ? mi.providerUserInfo.map((ii => {
            var {
              providerId: ui
            } = ii, Ui = Wi(ii, ["providerId"]);
            return {
              providerId: ui,
              uid: Ui.rawId || "",
              displayName: Ui.displayName || null,
              email: Ui.email || null,
              phoneNumber: Ui.phoneNumber || null,
              photoURL: Ui.photoUrl || null
            }
          })) : [];
          const Gi = (Ii = ii.providerData, vi = li, [...Ii.filter((ii => !vi.some((ui => ui.providerId === ii.providerId)))), ...vi]);
          var Ii, vi;
          const Si = ii.isAnonymous,
            Pi = !(ii.email && mi.passwordHash) && !(null === Gi || void 0 === Gi ? void 0 : Gi.length),
            Di = !!Si && Pi,
            Zi = {
              uid: mi.localId,
              displayName: mi.displayName || null,
              photoURL: mi.photoUrl || null,
              email: mi.email || null,
              emailVerified: mi.emailVerified || !1,
              phoneNumber: mi.phoneNumber || null,
              tenantId: mi.tenantId || null,
              providerData: Gi,
              metadata: new iu(mi.createdAt, mi.lastLoginAt),
              isAnonymous: Di
            };
          Object.assign(ii, Zi)
        }
        async function Uu(ii) {
          const ui = (0, ei.H)(ii);
          await uu(ui), await ui.auth._persistUserIfCurrent(ui), ui.auth._notifyListenersIfCurrent(ui)
        }
        class eu {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(ii) {
            gi(ii.idToken, "internal-error"), gi("undefined" !== typeof ii.idToken, "internal-error"), gi("undefined" !== typeof ii.refreshToken, "internal-error");
            const ui = "expiresIn" in ii && "undefined" !== typeof ii.expiresIn ? Number(ii.expiresIn) : function(ii) {
              const ui = Bi(ii);
              return gi(ui, "internal-error"), gi("undefined" !== typeof ui.exp, "internal-error"), gi("undefined" !== typeof ui.iat, "internal-error"), Number(ui.exp) - Number(ui.iat)
            }(ii.idToken);
            this.updateTokensAndExpiration(ii.idToken, ii.refreshToken, ui)
          }
          async getToken(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return gi(!this.accessToken || this.refreshToken, ii, "user-token-expired"), ui || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(ii, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(ii, ui) {
            const {
              accessToken: Ui,
              refreshToken: Ri,
              expiresIn: Wi
            } = await async function(ii, ui) {
              const Ui = await oi(ii, {}, (async () => {
                const Ui = (0, ei.$)({
                    grant_type: "refresh_token",
                    refresh_token: ui
                  }).slice(1),
                  {
                    tokenApiHost: Ri,
                    apiKey: Wi
                  } = ii.config,
                  mi = xi(ii, Ri, "/v1/token", `key=${Wi}`),
                  li = await ii._getAdditionalHeaders();
                return li["Content-Type"] = "application/x-www-form-urlencoded", fi.fetch()(mi, {
                  method: "POST",
                  headers: li,
                  body: Ui
                })
              }));
              return {
                accessToken: Ui.access_token,
                expiresIn: Ui.expires_in,
                refreshToken: Ui.refresh_token
              }
            }(ii, ui);
            this.updateTokensAndExpiration(Ui, Ri, Number(Wi))
          }
          updateTokensAndExpiration(ii, ui, Ui) {
            this.refreshToken = ui || null, this.accessToken = ii || null, this.expirationTime = Date.now() + 1e3 * Ui
          }
          static fromJSON(ii, ui) {
            const {
              refreshToken: Ui,
              accessToken: ei,
              expirationTime: Ri
            } = ui, Wi = new eu;
            return Ui && (gi("string" === typeof Ui, "internal-error", {
              appName: ii
            }), Wi.refreshToken = Ui), ei && (gi("string" === typeof ei, "internal-error", {
              appName: ii
            }), Wi.accessToken = ei), Ri && (gi("number" === typeof Ri, "internal-error", {
              appName: ii
            }), Wi.expirationTime = Ri), Wi
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(ii) {
            this.accessToken = ii.accessToken, this.refreshToken = ii.refreshToken, this.expirationTime = ii.expirationTime
          }
          _clone() {
            return Object.assign(new eu, this.toJSON())
          }
          _performRefresh() {
            return ri("not implemented")
          }
        }

        function Ru(ii, ui) {
          gi("string" === typeof ii || "undefined" === typeof ii, "internal-error", {
            appName: ui
          })
        }
        class Wu {
          constructor(ii) {
            var {
              uid: ui,
              auth: Ui,
              stsTokenManager: ei
            } = ii, Ri = Wi(ii, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Ci(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = ui, this.auth = Ui, this.stsTokenManager = ei, this.accessToken = ei.accessToken, this.displayName = Ri.displayName || null, this.email = Ri.email || null, this.emailVerified = Ri.emailVerified || !1, this.phoneNumber = Ri.phoneNumber || null, this.photoURL = Ri.photoURL || null, this.isAnonymous = Ri.isAnonymous || !1, this.tenantId = Ri.tenantId || null, this.providerData = Ri.providerData ? [...Ri.providerData] : [], this.metadata = new iu(Ri.createdAt || void 0, Ri.lastLoginAt || void 0)
          }
          async getIdToken(ii) {
            const ui = await Li(this, this.stsTokenManager.getToken(this.auth, ii));
            return gi(ui, this.auth, "internal-error"), this.accessToken !== ui && (this.accessToken = ui, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), ui
          }
          getIdTokenResult(ii) {
            return Ji(this, ii)
          }
          reload() {
            return Uu(this)
          }
          _assign(ii) {
            this !== ii && (gi(this.uid === ii.uid, this.auth, "internal-error"), this.displayName = ii.displayName, this.photoURL = ii.photoURL, this.email = ii.email, this.emailVerified = ii.emailVerified, this.phoneNumber = ii.phoneNumber, this.isAnonymous = ii.isAnonymous, this.tenantId = ii.tenantId, this.providerData = ii.providerData.map((ii => Object.assign({}, ii))), this.metadata._copy(ii.metadata), this.stsTokenManager._assign(ii.stsTokenManager))
          }
          _clone(ii) {
            const ui = new Wu(Object.assign(Object.assign({}, this), {
              auth: ii,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return ui.metadata._copy(this.metadata), ui
          }
          _onReload(ii) {
            gi(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = ii, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(ii) {
            this.reloadListener ? this.reloadListener(ii) : this.reloadUserInfo = ii
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Ui = !1;
            ii.idToken && ii.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(ii), Ui = !0), ui && await uu(this), await this.auth._persistUserIfCurrent(this), Ui && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const ii = await this.getIdToken();
            return await Li(this, async function(ii, ui) {
              return ci(ii, "POST", "/v1/accounts:delete", ui)
            }(this.auth, {
              idToken: ii
            })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut()
          }
          toJSON() {
            return Object.assign(Object.assign({
              uid: this.uid,
              email: this.email || void 0,
              emailVerified: this.emailVerified,
              displayName: this.displayName || void 0,
              isAnonymous: this.isAnonymous,
              photoURL: this.photoURL || void 0,
              phoneNumber: this.phoneNumber || void 0,
              tenantId: this.tenantId || void 0,
              providerData: this.providerData.map((ii => Object.assign({}, ii))),
              stsTokenManager: this.stsTokenManager.toJSON(),
              _redirectEventId: this._redirectEventId
            }, this.metadata.toJSON()), {
              apiKey: this.auth.config.apiKey,
              appName: this.auth.name
            })
          }
          get refreshToken() {
            return this.stsTokenManager.refreshToken || ""
          }
          static _fromJSON(ii, ui) {
            var Ui, ei, Ri, Wi, mi, li, Gi, Ii;
            const vi = null !== (Ui = ui.displayName) && void 0 !== Ui ? Ui : void 0,
              Si = null !== (ei = ui.email) && void 0 !== ei ? ei : void 0,
              Pi = null !== (Ri = ui.phoneNumber) && void 0 !== Ri ? Ri : void 0,
              Di = null !== (Wi = ui.photoURL) && void 0 !== Wi ? Wi : void 0,
              Zi = null !== (mi = ui.tenantId) && void 0 !== mi ? mi : void 0,
              Xi = null !== (li = ui._redirectEventId) && void 0 !== li ? li : void 0,
              Qi = null !== (Gi = ui.createdAt) && void 0 !== Gi ? Gi : void 0,
              zi = null !== (Ii = ui.lastLoginAt) && void 0 !== Ii ? Ii : void 0,
              {
                uid: Yi,
                emailVerified: di,
                isAnonymous: si,
                providerData: Oi,
                stsTokenManager: ti
              } = ui;
            gi(Yi && ti, ii, "internal-error");
            const Ti = eu.fromJSON(this.name, ti);
            gi("string" === typeof Yi, ii, "internal-error"), Ru(vi, ii.name), Ru(Si, ii.name), gi("boolean" === typeof di, ii, "internal-error"), gi("boolean" === typeof si, ii, "internal-error"), Ru(Pi, ii.name), Ru(Di, ii.name), Ru(Zi, ii.name), Ru(Xi, ii.name), Ru(Qi, ii.name), Ru(zi, ii.name);
            const qi = new Wu({
              uid: Yi,
              auth: ii,
              email: Si,
              emailVerified: di,
              displayName: vi,
              isAnonymous: si,
              photoURL: Di,
              phoneNumber: Pi,
              tenantId: Zi,
              stsTokenManager: Ti,
              createdAt: Qi,
              lastLoginAt: zi
            });
            return Oi && Array.isArray(Oi) && (qi.providerData = Oi.map((ii => Object.assign({}, ii)))), Xi && (qi._redirectEventId = Xi), qi
          }
          static async _fromIdTokenResponse(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const ei = new eu;
            ei.updateFromServerResponse(ui);
            const Ri = new Wu({
              uid: ui.localId,
              auth: ii,
              stsTokenManager: ei,
              isAnonymous: Ui
            });
            return await uu(Ri), Ri
          }
        }
        const mu = new Map;

        function lu(ii) {
          ki(ii instanceof Function, "Expected a class definition");
          let ui = mu.get(ii);
          return ui ? (ki(ui instanceof ii, "Instance stored in cache mismatched with class"), ui) : (ui = new ii, mu.set(ii, ui), ui)
        }
        class Gu {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(ii, ui) {
            this.storage[ii] = ui
          }
          async _get(ii) {
            const ui = this.storage[ii];
            return void 0 === ui ? null : ui
          }
          async _remove(ii) {
            delete this.storage[ii]
          }
          _addListener(ii, ui) {}
          _removeListener(ii, ui) {}
        }
        Gu.type = "NONE";
        const Iu = Gu;

        function vu(ii, ui, Ui) {
          return `firebase:${ii}:${ui}:${Ui}`
        }
        class Su {
          constructor(ii, ui, Ui) {
            this.persistence = ii, this.auth = ui, this.userKey = Ui;
            const {
              config: ei,
              name: Ri
            } = this.auth;
            this.fullUserKey = vu(this.userKey, ei.apiKey, Ri), this.fullPersistenceKey = vu("persistence", ei.apiKey, Ri), this.boundEventHandler = ui._onStorageEvent.bind(ui), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(ii) {
            return this.persistence._set(this.fullUserKey, ii.toJSON())
          }
          async getCurrentUser() {
            const ii = await this.persistence._get(this.fullUserKey);
            return ii ? Wu._fromJSON(this.auth, ii) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(ii) {
            if (this.persistence === ii) return;
            const ui = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = ii, ui ? this.setCurrentUser(ui) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!ui.length) return new Su(lu(Iu), ii, Ui);
            const ei = (await Promise.all(ui.map((async ii => {
              if (await ii._isAvailable()) return ii
            })))).filter((ii => ii));
            let Ri = ei[0] || lu(Iu);
            const Wi = vu(Ui, ii.config.apiKey, ii.name);
            let mi = null;
            for (const Ii of ui) try {
              const ui = await Ii._get(Wi);
              if (ui) {
                const Ui = Wu._fromJSON(ii, ui);
                Ii !== Ri && (mi = Ui), Ri = Ii;
                break
              }
            } catch (Gi) {}
            const li = ei.filter((ii => ii._shouldAllowMigration));
            return Ri._shouldAllowMigration && li.length ? (Ri = li[0], mi && await Ri._set(Wi, mi.toJSON()), await Promise.all(ui.map((async ii => {
              if (ii !== Ri) try {
                await ii._remove(Wi)
              } catch (Gi) {}
            }))), new Su(Ri, ii, Ui)) : new Su(Ri, ii, Ui)
          }
        }

        function Pu(ii) {
          const ui = ii.toLowerCase();
          if (ui.includes("opera/") || ui.includes("opr/") || ui.includes("opios/")) return "Opera";
          if (Qu(ui)) return "IEMobile";
          if (ui.includes("msie") || ui.includes("trident/")) return "IE";
          if (ui.includes("edge/")) return "Edge";
          if (Du(ui)) return "Firefox";
          if (ui.includes("silk/")) return "Silk";
          if (Yu(ui)) return "Blackberry";
          if (du(ui)) return "Webos";
          if (Zu(ui)) return "Safari";
          if ((ui.includes("chrome/") || Xu(ui)) && !ui.includes("edge/")) return "Chrome";
          if (zu(ui)) return "Android";
          {
            const ui = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              Ui = ii.match(ui);
            if (2 === (null === Ui || void 0 === Ui ? void 0 : Ui.length)) return Ui[1]
          }
          return "Other"
        }

        function Du() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ei.J)();
          return /firefox\//i.test(ii)
        }

        function Zu() {
          const ii = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ei.J)()).toLowerCase();
          return ii.includes("safari/") && !ii.includes("chrome/") && !ii.includes("crios/") && !ii.includes("android")
        }

        function Xu() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ei.J)();
          return /crios\//i.test(ii)
        }

        function Qu() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ei.J)();
          return /iemobile/i.test(ii)
        }

        function zu() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ei.J)();
          return /android/i.test(ii)
        }

        function Yu() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ei.J)();
          return /blackberry/i.test(ii)
        }

        function du() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ei.J)();
          return /webos/i.test(ii)
        }

        function su() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ei.J)();
          return /iphone|ipad|ipod/i.test(ii) || /macintosh/i.test(ii) && /mobile/i.test(ii)
        }

        function Ou() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ei.J)();
          return su(ii) || zu(ii) || du(ii) || Yu(ii) || /windows phone/i.test(ii) || Qu(ii)
        }

        function tu(ii) {
          let ui, Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (ii) {
            case "Browser":
              ui = Pu((0, ei.J)());
              break;
            case "Worker":
              ui = `${Pu((0,ei.J)())}-${ii}`;
              break;
            default:
              ui = ii
          }
          const Wi = Ui.length ? Ui.join(",") : "FirebaseCore-web";
          return `${ui}/JsCore/${Ri.d}/${Wi}`
        }
        async function Tu(ii, ui) {
          return ci(ii, "GET", "/v2/recaptchaConfig", Ki(ii, ui))
        }

        function qu(ii) {
          return void 0 !== ii && void 0 !== ii.getResponse
        }

        function hu(ii) {
          return void 0 !== ii && void 0 !== ii.enterprise
        }
        class gu {
          constructor(ii) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === ii.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = ii.recaptchaKey.split("/")[3], this.emailPasswordEnabled = ii.recaptchaEnforcementState.some((ii => "EMAIL_PASSWORD_PROVIDER" === ii.provider && "OFF" !== ii.enforcementState))
          }
        }

        function ru(ii) {
          return new Promise(((ui, Ui) => {
            const ei = document.createElement("script");
            ei.setAttribute("src", ii), ei.onload = ui, ei.onerror = ii => {
                const ui = Oi("internal-error");
                ui.customData = ii, Ui(ui)
              }, ei.type = "text/javascript", ei.charset = "UTF-8",
              function() {
                var ii, ui;
                return null !== (ui = null === (ii = document.getElementsByTagName("head")) || void 0 === ii ? void 0 : ii[0]) && void 0 !== ui ? ui : document
              }().appendChild(ei)
          }))
        }

        function ku(ii) {
          return `__${ii}${Math.floor(1e6*Math.random())}`
        }
        class ju {
          constructor(ii) {
            this.type = "recaptcha-enterprise", this.auth = Eu(ii)
          }
          async verify() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function Ui(ui, Ui, ei) {
              const Ri = window.grecaptcha;
              hu(Ri) ? Ri.enterprise.ready((() => {
                Ri.enterprise.execute(ui, {
                  action: ii
                }).then((ii => {
                  Ui(ii)
                })).catch((() => {
                  Ui("NO_RECAPTCHA")
                }))
              })) : ei(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((ii, ei) => {
              (async function(ii) {
                if (!ui) {
                  if (null == ii.tenantId && null != ii._agentRecaptchaConfig) return ii._agentRecaptchaConfig.siteKey;
                  if (null != ii.tenantId && void 0 !== ii._tenantRecaptchaConfigs[ii.tenantId]) return ii._tenantRecaptchaConfigs[ii.tenantId].siteKey
                }
                return new Promise((async (ui, Ui) => {
                  Tu(ii, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((ei => {
                    if (void 0 !== ei.recaptchaKey) {
                      const Ui = new gu(ei);
                      return null == ii.tenantId ? ii._agentRecaptchaConfig = Ui : ii._tenantRecaptchaConfigs[ii.tenantId] = Ui, ui(Ui.siteKey)
                    }
                    Ui(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((ii => {
                    Ui(ii)
                  }))
                }))
              })(this.auth).then((Ri => {
                if (!ui && hu(window.grecaptcha)) Ui(Ri, ii, ei);
                else {
                  if ("undefined" === typeof window) return void ei(new Error("RecaptchaVerifier is only supported in browser"));
                  ru("https://www.google.com/recaptcha/enterprise.js?render=" + Ri).then((() => {
                    Ui(Ri, ii, ei)
                  })).catch((ii => {
                    ei(ii)
                  }))
                }
              })).catch((ii => {
                ei(ii)
              }))
            }))
          }
        }
        async function nu(ii, ui, Ui) {
          let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const Ri = new ju(ii);
          let Wi;
          try {
            Wi = await Ri.verify(Ui)
          } catch (li) {
            Wi = await Ri.verify(Ui, !0)
          }
          const mi = Object.assign({}, ui);
          return ei ? Object.assign(mi, {
            captchaResp: Wi
          }) : Object.assign(mi, {
            captchaResponse: Wi
          }), Object.assign(mi, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(mi, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), mi
        }
        class Vu {
          constructor(ii) {
            this.auth = ii, this.queue = []
          }
          pushCallback(ii, ui) {
            const Ui = ui => new Promise(((Ui, ei) => {
              try {
                Ui(ii(ui))
              } catch (Ri) {
                ei(Ri)
              }
            }));
            Ui.onAbort = ui, this.queue.push(Ui);
            const ei = this.queue.length - 1;
            return () => {
              this.queue[ei] = () => Promise.resolve()
            }
          }
          async runMiddleware(ii) {
            if (this.auth.currentUser === ii) return;
            const ui = [];
            try {
              for (const Ui of this.queue) await Ui(ii), Ui.onAbort && ui.push(Ui.onAbort)
            } catch (Ui) {
              ui.reverse();
              for (const ii of ui) try {
                ii()
              } catch (ei) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === Ui || void 0 === Ui ? void 0 : Ui.message
              })
            }
          }
        }
        class Hu {
          constructor(ii, ui, Ui, ei) {
            this.app = ii, this.heartbeatServiceProvider = ui, this.appCheckServiceProvider = Ui, this.config = ei, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new fu(this), this.idTokenSubscription = new fu(this), this.beforeStateQueue = new Vu(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Qi, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = ii.name, this.clientVersion = ei.sdkClientVersion
          }
          _initializeWithPersistence(ii, ui) {
            return ui && (this._popupRedirectResolver = lu(ui)), this._initializationPromise = this.queue((async () => {
              var Ui, ei;
              if (!this._deleted && (this.persistenceManager = await Su.create(this, ii), !this._deleted)) {
                if (null === (Ui = this._popupRedirectResolver) || void 0 === Ui ? void 0 : Ui._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (Ri) {}
                await this.initializeCurrentUser(ui), this.lastNotifiedUid = (null === (ei = this.currentUser) || void 0 === ei ? void 0 : ei.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const ii = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || ii ? this.currentUser && ii && this.currentUser.uid === ii.uid ? (this._currentUser._assign(ii), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(ii, !0) : void 0
          }
          async initializeCurrentUser(ii) {
            var ui;
            const Ui = await this.assertedPersistence.getCurrentUser();
            let ei = Ui,
              Ri = !1;
            if (ii && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const Ui = null === (ui = this.redirectUser) || void 0 === ui ? void 0 : ui._redirectEventId,
                Wi = null === ei || void 0 === ei ? void 0 : ei._redirectEventId,
                mi = await this.tryRedirectSignIn(ii);
              Ui && Ui !== Wi || !(null === mi || void 0 === mi ? void 0 : mi.user) || (ei = mi.user, Ri = !0)
            }
            if (!ei) return this.directlySetCurrentUser(null);
            if (!ei._redirectEventId) {
              if (Ri) try {
                await this.beforeStateQueue.runMiddleware(ei)
              } catch (Wi) {
                ei = Ui, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Wi)))
              }
              return ei ? this.reloadAndSetCurrentUserOrClear(ei) : this.directlySetCurrentUser(null)
            }
            return gi(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === ei._redirectEventId ? this.directlySetCurrentUser(ei) : this.reloadAndSetCurrentUserOrClear(ei)
          }
          async tryRedirectSignIn(ii) {
            let ui = null;
            try {
              ui = await this._popupRedirectResolver._completeRedirectFn(this, ii, !0)
            } catch (Ui) {
              await this._setRedirectUser(null)
            }
            return ui
          }
          async reloadAndSetCurrentUserOrClear(ii) {
            try {
              await uu(ii)
            } catch (ui) {
              if ("auth/network-request-failed" !== (null === ui || void 0 === ui ? void 0 : ui.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(ii)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const ii = navigator;
              return ii.languages && ii.languages[0] || ii.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(ii) {
            const ui = ii ? (0, ei.H)(ii) : null;
            return ui && gi(ui.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(ui && ui._clone(this))
          }
          async _updateCurrentUser(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return ii && gi(this.tenantId === ii.tenantId, this, "tenant-id-mismatch"), ui || await this.beforeStateQueue.runMiddleware(ii), this.queue((async () => {
              await this.directlySetCurrentUser(ii), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(ii) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(lu(ii))
            }))
          }
          async initializeRecaptchaConfig() {
            const ii = await Tu(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              ui = new gu(ii);
            if (null == this.tenantId ? this._agentRecaptchaConfig = ui : this._tenantRecaptchaConfigs[this.tenantId] = ui, ui.emailPasswordEnabled) {
              new ju(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(ii) {
            this._errorFactory = new ei.d("auth", "Firebase", ii())
          }
          onAuthStateChanged(ii, ui, Ui) {
            return this.registerStateListener(this.authStateSubscription, ii, ui, Ui)
          }
          beforeAuthStateChanged(ii, ui) {
            return this.beforeStateQueue.pushCallback(ii, ui)
          }
          onIdTokenChanged(ii, ui, Ui) {
            return this.registerStateListener(this.idTokenSubscription, ii, ui, Ui)
          }
          toJSON() {
            var ii;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (ii = this._currentUser) || void 0 === ii ? void 0 : ii.toJSON()
            }
          }
          async _setRedirectUser(ii, ui) {
            const Ui = await this.getOrInitRedirectPersistenceManager(ui);
            return null === ii ? Ui.removeCurrentUser() : Ui.setCurrentUser(ii)
          }
          async getOrInitRedirectPersistenceManager(ii) {
            if (!this.redirectPersistenceManager) {
              const ui = ii && lu(ii) || this._popupRedirectResolver;
              gi(ui, this, "argument-error"), this.redirectPersistenceManager = await Su.create(this, [lu(ui._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(ii) {
            var ui, Ui;
            return this._isInitialized && await this.queue((async () => {})), (null === (ui = this._currentUser) || void 0 === ui ? void 0 : ui._redirectEventId) === ii ? this._currentUser : (null === (Ui = this.redirectUser) || void 0 === Ui ? void 0 : Ui._redirectEventId) === ii ? this.redirectUser : null
          }
          async _persistUserIfCurrent(ii) {
            if (ii === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(ii)))
          }
          _notifyListenersIfCurrent(ii) {
            ii === this.currentUser && this.notifyAuthListeners()
          }
          _key() {
            return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`
          }
          _startProactiveRefresh() {
            this.isProactiveRefreshEnabled = !0, this.currentUser && this._currentUser._startProactiveRefresh()
          }
          _stopProactiveRefresh() {
            this.isProactiveRefreshEnabled = !1, this.currentUser && this._currentUser._stopProactiveRefresh()
          }
          get _currentUser() {
            return this.currentUser
          }
          notifyAuthListeners() {
            var ii, ui;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const Ui = null !== (ui = null === (ii = this.currentUser) || void 0 === ii ? void 0 : ii.uid) && void 0 !== ui ? ui : null;
            this.lastNotifiedUid !== Ui && (this.lastNotifiedUid = Ui, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(ii, ui, Ui, ei) {
            if (this._deleted) return () => {};
            const Ri = "function" === typeof ui ? ui : ui.next.bind(ui),
              Wi = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return gi(Wi, this, "internal-error"), Wi.then((() => Ri(this.currentUser))), "function" === typeof ui ? ii.addObserver(ui, Ui, ei) : ii.addObserver(ui)
          }
          async directlySetCurrentUser(ii) {
            this.currentUser && this.currentUser !== ii && this._currentUser._stopProactiveRefresh(), ii && this.isProactiveRefreshEnabled && ii._startProactiveRefresh(), this.currentUser = ii, ii ? await this.assertedPersistence.setCurrentUser(ii) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(ii) {
            return this.operations = this.operations.then(ii, ii), this.operations
          }
          get assertedPersistence() {
            return gi(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(ii) {
            ii && !this.frameworks.includes(ii) && (this.frameworks.push(ii), this.frameworks.sort(), this.clientVersion = tu(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var ii;
            const ui = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (ui["X-Firebase-gmpid"] = this.app.options.appId);
            const Ui = await (null === (ii = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ii ? void 0 : ii.getHeartbeatsHeader());
            Ui && (ui["X-Firebase-Client"] = Ui);
            const ei = await this._getAppCheckToken();
            return ei && (ui["X-Firebase-AppCheck"] = ei), ui
          }
          async _getAppCheckToken() {
            var ii;
            const ui = await (null === (ii = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ii ? void 0 : ii.getToken());
            return (null === ui || void 0 === ui ? void 0 : ui.error) && function(ii) {
              if (Yi.logLevel <= mi.c.WARN) {
                for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
                Yi.warn(`Auth (${Ri.d}): ${ii}`, ...Ui)
              }
            }(`Error while retrieving App Check token: ${ui.error}`), null === ui || void 0 === ui ? void 0 : ui.token
          }
        }

        function Eu(ii) {
          return (0, ei.H)(ii)
        }
        class fu {
          constructor(ii) {
            this.auth = ii, this.observer = null, this.addObserver = (0, ei.r)((ii => this.observer = ii))
          }
          get next() {
            return gi(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function Nu(ii, ui) {
          const Ui = (0, Ri.u)(ii, "auth");
          if (Ui.isInitialized()) {
            const ii = Ui.getImmediate(),
              Ri = Ui.getOptions();
            if ((0, ei.s)(Ri, null !== ui && void 0 !== ui ? ui : {})) return ii;
            si(ii, "already-initialized")
          }
          return Ui.initialize({
            options: ui
          })
        }

        function yu(ii, ui, Ui) {
          const ei = Eu(ii);
          gi(ei._canInitEmulator, ei, "emulator-config-failed"), gi(/^https?:\/\//.test(ui), ei, "invalid-emulator-scheme");
          const Ri = !!(null === Ui || void 0 === Ui ? void 0 : Ui.disableWarnings),
            Wi = Ku(ui),
            {
              host: mi,
              port: li
            } = function(ii) {
              const ui = Ku(ii),
                Ui = /(\/\/)?([^?#/]+)/.exec(ii.substr(ui.length));
              if (!Ui) return {
                host: "",
                port: null
              };
              const ei = Ui[2].split("@").pop() || "",
                Ri = /^(\[[^\]]+\])(:|$)/.exec(ei);
              if (Ri) {
                const ii = Ri[1];
                return {
                  host: ii,
                  port: cu(ei.substr(ii.length + 1))
                }
              } {
                const [ii, ui] = ei.split(":");
                return {
                  host: ii,
                  port: cu(ui)
                }
              }
            }(ui),
            Gi = null === li ? "" : `:${li}`;
          ei.config.emulator = {
            url: `${Wi}//${mi}${Gi}/`
          }, ei.settings.appVerificationDisabledForTesting = !0, ei.emulatorConfig = Object.freeze({
            host: mi,
            port: li,
            protocol: Wi.replace(":", ""),
            options: Object.freeze({
              disableWarnings: Ri
            })
          }), Ri || function() {
            function ii() {
              const ii = document.createElement("p"),
                ui = ii.style;
              ii.innerText = "Running in emulator mode. Do not use with production credentials.", ui.position = "fixed", ui.width = "100%", ui.backgroundColor = "#ffffff", ui.border = ".1em solid #000000", ui.color = "#b50000", ui.bottom = "0px", ui.left = "0px", ui.margin = "0px", ui.zIndex = "10000", ui.textAlign = "center", ii.classList.add("firebase-emulator-warning"), document.body.appendChild(ii)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", ii) : ii())
          }()
        }

        function Ku(ii) {
          const ui = ii.indexOf(":");
          return ui < 0 ? "" : ii.substr(0, ui + 1)
        }

        function cu(ii) {
          if (!ii) return null;
          const ui = Number(ii);
          return isNaN(ui) ? null : ui
        }
        class ou {
          constructor(ii, ui) {
            this.providerId = ii, this.signInMethod = ui
          }
          toJSON() {
            return ri("not implemented")
          }
          _getIdTokenResponse(ii) {
            return ri("not implemented")
          }
          _linkToIdToken(ii, ui) {
            return ri("not implemented")
          }
          _getReauthenticationResolver(ii) {
            return ri("not implemented")
          }
        }
        async function Fu(ii, ui) {
          return ci(ii, "POST", "/v1/accounts:resetPassword", Ki(ii, ui))
        }
        async function xu(ii, ui) {
          return ci(ii, "POST", "/v1/accounts:update", ui)
        }
        async function au(ii, ui) {
          return Fi(ii, "POST", "/v1/accounts:signInWithPassword", Ki(ii, ui))
        }
        async function Au(ii, ui) {
          return ci(ii, "POST", "/v1/accounts:sendOobCode", Ki(ii, ui))
        }
        async function Mu(ii, ui) {
          return Au(ii, ui)
        }
        async function bu(ii, ui) {
          return Au(ii, ui)
        }
        class Ju extends ou {
          constructor(ii, ui, Ui) {
            let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", Ui), this._email = ii, this._password = ui, this._tenantId = ei
          }
          static _fromEmailAndPassword(ii, ui) {
            return new Ju(ii, ui, "password")
          }
          static _fromEmailAndCode(ii, ui) {
            return new Ju(ii, ui, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(ii) {
            const ui = "string" === typeof ii ? JSON.parse(ii) : ii;
            if ((null === ui || void 0 === ui ? void 0 : ui.email) && (null === ui || void 0 === ui ? void 0 : ui.password)) {
              if ("password" === ui.signInMethod) return this._fromEmailAndPassword(ui.email, ui.password);
              if ("emailLink" === ui.signInMethod) return this._fromEmailAndCode(ui.email, ui.password, ui.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(ii) {
            var ui;
            switch (this.signInMethod) {
              case "password":
                const Ui = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (ui = ii._getRecaptchaConfig()) || void 0 === ui ? void 0 : ui.emailPasswordEnabled) {
                  const ui = await nu(ii, Ui, "signInWithPassword");
                  return au(ii, ui)
                }
                return au(ii, Ui).catch((async ui => {
                  if ("auth/missing-recaptcha-token" === ui.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const ui = await nu(ii, Ui, "signInWithPassword");
                    return au(ii, ui)
                  }
                  return Promise.reject(ui)
                }));
              case "emailLink":
                return async function(ii, ui) {
                  return Fi(ii, "POST", "/v1/accounts:signInWithEmailLink", Ki(ii, ui))
                }(ii, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                si(ii, "internal-error")
            }
          }
          async _linkToIdToken(ii, ui) {
            switch (this.signInMethod) {
              case "password":
                return xu(ii, {
                  idToken: ui,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(ii, ui) {
                  return Fi(ii, "POST", "/v1/accounts:signInWithEmailLink", Ki(ii, ui))
                }(ii, {
                  idToken: ui,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                si(ii, "internal-error")
            }
          }
          _getReauthenticationResolver(ii) {
            return this._getIdTokenResponse(ii)
          }
        }
        async function wu(ii, ui) {
          return Fi(ii, "POST", "/v1/accounts:signInWithIdp", Ki(ii, ui))
        }
        class Bu extends ou {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(ii) {
            const ui = new Bu(ii.providerId, ii.signInMethod);
            return ii.idToken || ii.accessToken ? (ii.idToken && (ui.idToken = ii.idToken), ii.accessToken && (ui.accessToken = ii.accessToken), ii.nonce && !ii.pendingToken && (ui.nonce = ii.nonce), ii.pendingToken && (ui.pendingToken = ii.pendingToken)) : ii.oauthToken && ii.oauthTokenSecret ? (ui.accessToken = ii.oauthToken, ui.secret = ii.oauthTokenSecret) : si("argument-error"), ui
          }
          toJSON() {
            return {
              idToken: this.idToken,
              accessToken: this.accessToken,
              secret: this.secret,
              nonce: this.nonce,
              pendingToken: this.pendingToken,
              providerId: this.providerId,
              signInMethod: this.signInMethod
            }
          }
          static fromJSON(ii) {
            const ui = "string" === typeof ii ? JSON.parse(ii) : ii,
              {
                providerId: Ui,
                signInMethod: ei
              } = ui,
              Ri = Wi(ui, ["providerId", "signInMethod"]);
            if (!Ui || !ei) return null;
            const mi = new Bu(Ui, ei);
            return mi.idToken = Ri.idToken || void 0, mi.accessToken = Ri.accessToken || void 0, mi.secret = Ri.secret, mi.nonce = Ri.nonce, mi.pendingToken = Ri.pendingToken || null, mi
          }
          _getIdTokenResponse(ii) {
            return wu(ii, this.buildRequest())
          }
          _linkToIdToken(ii, ui) {
            const Ui = this.buildRequest();
            return Ui.idToken = ui, wu(ii, Ui)
          }
          _getReauthenticationResolver(ii) {
            const ui = this.buildRequest();
            return ui.autoCreate = !1, wu(ii, ui)
          }
          buildRequest() {
            const ii = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) ii.pendingToken = this.pendingToken;
            else {
              const ui = {};
              this.idToken && (ui.id_token = this.idToken), this.accessToken && (ui.access_token = this.accessToken), this.secret && (ui.oauth_token_secret = this.secret), ui.providerId = this.providerId, this.nonce && !this.pendingToken && (ui.nonce = this.nonce), ii.postBody = (0, ei.$)(ui)
            }
            return ii
          }
        }
        const pu = {
          USER_NOT_FOUND: "user-not-found"
        };
        class Lu extends ou {
          constructor(ii) {
            super("phone", "phone"), this.params = ii
          }
          static _fromVerification(ii, ui) {
            return new Lu({
              verificationId: ii,
              verificationCode: ui
            })
          }
          static _fromTokenResponse(ii, ui) {
            return new Lu({
              phoneNumber: ii,
              temporaryProof: ui
            })
          }
          _getIdTokenResponse(ii) {
            return async function(ii, ui) {
              return Fi(ii, "POST", "/v1/accounts:signInWithPhoneNumber", Ki(ii, ui))
            }(ii, this._makeVerificationRequest())
          }
          _linkToIdToken(ii, ui) {
            return async function(ii, ui) {
              const Ui = await Fi(ii, "POST", "/v1/accounts:signInWithPhoneNumber", Ki(ii, ui));
              if (Ui.temporaryProof) throw Ai(ii, "account-exists-with-different-credential", Ui);
              return Ui
            }(ii, Object.assign({
              idToken: ui
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(ii) {
            return async function(ii, ui) {
              return Fi(ii, "POST", "/v1/accounts:signInWithPhoneNumber", Ki(ii, Object.assign(Object.assign({}, ui), {
                operation: "REAUTH"
              })), pu)
            }(ii, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: ii,
              phoneNumber: ui,
              verificationId: Ui,
              verificationCode: ei
            } = this.params;
            return ii && ui ? {
              temporaryProof: ii,
              phoneNumber: ui
            } : {
              sessionInfo: Ui,
              code: ei
            }
          }
          toJSON() {
            const ii = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (ii.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (ii.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (ii.verificationCode = this.params.verificationCode), this.params.verificationId && (ii.verificationId = this.params.verificationId), ii
          }
          static fromJSON(ii) {
            "string" === typeof ii && (ii = JSON.parse(ii));
            const {
              verificationId: ui,
              verificationCode: Ui,
              phoneNumber: ei,
              temporaryProof: Ri
            } = ii;
            return Ui || ui || ei || Ri ? new Lu({
              verificationId: ui,
              verificationCode: Ui,
              phoneNumber: ei,
              temporaryProof: Ri
            }) : null
          }
        }
        class Cu {
          constructor(ii) {
            var ui, Ui, Ri, Wi, mi, li;
            const Gi = (0, ei.Z)((0, ei.v)(ii)),
              Ii = null !== (ui = Gi.apiKey) && void 0 !== ui ? ui : null,
              vi = null !== (Ui = Gi.oobCode) && void 0 !== Ui ? Ui : null,
              Si = function(ii) {
                switch (ii) {
                  case "recoverEmail":
                    return "RECOVER_EMAIL";
                  case "resetPassword":
                    return "PASSWORD_RESET";
                  case "signIn":
                    return "EMAIL_SIGNIN";
                  case "verifyEmail":
                    return "VERIFY_EMAIL";
                  case "verifyAndChangeEmail":
                    return "VERIFY_AND_CHANGE_EMAIL";
                  case "revertSecondFactorAddition":
                    return "REVERT_SECOND_FACTOR_ADDITION";
                  default:
                    return null
                }
              }(null !== (Ri = Gi.mode) && void 0 !== Ri ? Ri : null);
            gi(Ii && vi && Si, "argument-error"), this.apiKey = Ii, this.operation = Si, this.code = vi, this.continueUrl = null !== (Wi = Gi.continueUrl) && void 0 !== Wi ? Wi : null, this.languageCode = null !== (mi = Gi.languageCode) && void 0 !== mi ? mi : null, this.tenantId = null !== (li = Gi.tenantId) && void 0 !== li ? li : null
          }
          static parseLink(ii) {
            const ui = function(ii) {
              const ui = (0, ei.Z)((0, ei.v)(ii)).link,
                Ui = ui ? (0, ei.Z)((0, ei.v)(ui)).deep_link_id : null,
                Ri = (0, ei.Z)((0, ei.v)(ii)).deep_link_id;
              return (Ri ? (0, ei.Z)((0, ei.v)(Ri)).link : null) || Ri || Ui || ui || ii
            }(ii);
            try {
              return new Cu(ui)
            } catch (Ui) {
              return null
            }
          }
        }

        function iU(ii) {
          return Cu.parseLink(ii)
        }
        class uU {
          constructor() {
            this.providerId = uU.PROVIDER_ID
          }
          static credential(ii, ui) {
            return Ju._fromEmailAndPassword(ii, ui)
          }
          static credentialWithLink(ii, ui) {
            const Ui = Cu.parseLink(ui);
            return gi(Ui, "argument-error"), Ju._fromEmailAndCode(ii, Ui.code, Ui.tenantId)
          }
        }
        uU.PROVIDER_ID = "password", uU.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", uU.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class UU {
          constructor(ii) {
            this.providerId = ii, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(ii) {
            this.defaultLanguageCode = ii
          }
          setCustomParameters(ii) {
            return this.customParameters = ii, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class eU extends UU {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(ii) {
            return this.scopes.includes(ii) || this.scopes.push(ii), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class RU extends eU {
          static credentialFromJSON(ii) {
            const ui = "string" === typeof ii ? JSON.parse(ii) : ii;
            return gi("providerId" in ui && "signInMethod" in ui, "argument-error"), Bu._fromParams(ui)
          }
          credential(ii) {
            return this._credential(Object.assign(Object.assign({}, ii), {
              nonce: ii.rawNonce
            }))
          }
          _credential(ii) {
            return gi(ii.idToken || ii.accessToken, "argument-error"), Bu._fromParams(Object.assign(Object.assign({}, ii), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(ii) {
            return RU.oauthCredentialFromTaggedObject(ii)
          }
          static credentialFromError(ii) {
            return RU.oauthCredentialFromTaggedObject(ii.customData || {})
          }
          static oauthCredentialFromTaggedObject(ii) {
            let {
              _tokenResponse: ui
            } = ii;
            if (!ui) return null;
            const {
              oauthIdToken: Ui,
              oauthAccessToken: ei,
              oauthTokenSecret: Ri,
              pendingToken: Wi,
              nonce: mi,
              providerId: li
            } = ui;
            if (!ei && !Ri && !Ui && !Wi) return null;
            if (!li) return null;
            try {
              return new RU(li)._credential({
                idToken: Ui,
                accessToken: ei,
                nonce: mi,
                pendingToken: Wi
              })
            } catch (Gi) {
              return null
            }
          }
        }
        class WU extends eU {
          constructor() {
            super("facebook.com")
          }
          static credential(ii) {
            return Bu._fromParams({
              providerId: WU.PROVIDER_ID,
              signInMethod: WU.FACEBOOK_SIGN_IN_METHOD,
              accessToken: ii
            })
          }
          static credentialFromResult(ii) {
            return WU.credentialFromTaggedObject(ii)
          }
          static credentialFromError(ii) {
            return WU.credentialFromTaggedObject(ii.customData || {})
          }
          static credentialFromTaggedObject(ii) {
            let {
              _tokenResponse: ui
            } = ii;
            if (!ui || !("oauthAccessToken" in ui)) return null;
            if (!ui.oauthAccessToken) return null;
            try {
              return WU.credential(ui.oauthAccessToken)
            } catch (Ui) {
              return null
            }
          }
        }
        WU.FACEBOOK_SIGN_IN_METHOD = "facebook.com", WU.PROVIDER_ID = "facebook.com";
        class mU extends eU {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(ii, ui) {
            return Bu._fromParams({
              providerId: mU.PROVIDER_ID,
              signInMethod: mU.GOOGLE_SIGN_IN_METHOD,
              idToken: ii,
              accessToken: ui
            })
          }
          static credentialFromResult(ii) {
            return mU.credentialFromTaggedObject(ii)
          }
          static credentialFromError(ii) {
            return mU.credentialFromTaggedObject(ii.customData || {})
          }
          static credentialFromTaggedObject(ii) {
            let {
              _tokenResponse: ui
            } = ii;
            if (!ui) return null;
            const {
              oauthIdToken: Ui,
              oauthAccessToken: ei
            } = ui;
            if (!Ui && !ei) return null;
            try {
              return mU.credential(Ui, ei)
            } catch (Ri) {
              return null
            }
          }
        }
        mU.GOOGLE_SIGN_IN_METHOD = "google.com", mU.PROVIDER_ID = "google.com";
        class lU extends eU {
          constructor() {
            super("github.com")
          }
          static credential(ii) {
            return Bu._fromParams({
              providerId: lU.PROVIDER_ID,
              signInMethod: lU.GITHUB_SIGN_IN_METHOD,
              accessToken: ii
            })
          }
          static credentialFromResult(ii) {
            return lU.credentialFromTaggedObject(ii)
          }
          static credentialFromError(ii) {
            return lU.credentialFromTaggedObject(ii.customData || {})
          }
          static credentialFromTaggedObject(ii) {
            let {
              _tokenResponse: ui
            } = ii;
            if (!ui || !("oauthAccessToken" in ui)) return null;
            if (!ui.oauthAccessToken) return null;
            try {
              return lU.credential(ui.oauthAccessToken)
            } catch (Ui) {
              return null
            }
          }
        }
        lU.GITHUB_SIGN_IN_METHOD = "github.com", lU.PROVIDER_ID = "github.com";
        class GU extends ou {
          constructor(ii, ui) {
            super(ii, ii), this.pendingToken = ui
          }
          _getIdTokenResponse(ii) {
            return wu(ii, this.buildRequest())
          }
          _linkToIdToken(ii, ui) {
            const Ui = this.buildRequest();
            return Ui.idToken = ui, wu(ii, Ui)
          }
          _getReauthenticationResolver(ii) {
            const ui = this.buildRequest();
            return ui.autoCreate = !1, wu(ii, ui)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(ii) {
            const ui = "string" === typeof ii ? JSON.parse(ii) : ii,
              {
                providerId: Ui,
                signInMethod: ei,
                pendingToken: Ri
              } = ui;
            return Ui && ei && Ri && Ui === ei ? new GU(Ui, Ri) : null
          }
          static _create(ii, ui) {
            return new GU(ii, ui)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class IU extends UU {
          constructor(ii) {
            gi(ii.startsWith("saml."), "argument-error"), super(ii)
          }
          static credentialFromResult(ii) {
            return IU.samlCredentialFromTaggedObject(ii)
          }
          static credentialFromError(ii) {
            return IU.samlCredentialFromTaggedObject(ii.customData || {})
          }
          static credentialFromJSON(ii) {
            const ui = GU.fromJSON(ii);
            return gi(ui, "argument-error"), ui
          }
          static samlCredentialFromTaggedObject(ii) {
            let {
              _tokenResponse: ui
            } = ii;
            if (!ui) return null;
            const {
              pendingToken: Ui,
              providerId: ei
            } = ui;
            if (!Ui || !ei) return null;
            try {
              return GU._create(ei, Ui)
            } catch (Ri) {
              return null
            }
          }
        }
        class vU extends eU {
          constructor() {
            super("twitter.com")
          }
          static credential(ii, ui) {
            return Bu._fromParams({
              providerId: vU.PROVIDER_ID,
              signInMethod: vU.TWITTER_SIGN_IN_METHOD,
              oauthToken: ii,
              oauthTokenSecret: ui
            })
          }
          static credentialFromResult(ii) {
            return vU.credentialFromTaggedObject(ii)
          }
          static credentialFromError(ii) {
            return vU.credentialFromTaggedObject(ii.customData || {})
          }
          static credentialFromTaggedObject(ii) {
            let {
              _tokenResponse: ui
            } = ii;
            if (!ui) return null;
            const {
              oauthAccessToken: Ui,
              oauthTokenSecret: ei
            } = ui;
            if (!Ui || !ei) return null;
            try {
              return vU.credential(Ui, ei)
            } catch (Ri) {
              return null
            }
          }
        }
        async function SU(ii, ui) {
          return Fi(ii, "POST", "/v1/accounts:signUp", Ki(ii, ui))
        }
        vU.TWITTER_SIGN_IN_METHOD = "twitter.com", vU.PROVIDER_ID = "twitter.com";
        class PU {
          constructor(ii) {
            this.user = ii.user, this.providerId = ii.providerId, this._tokenResponse = ii._tokenResponse, this.operationType = ii.operationType
          }
          static async _fromIdTokenResponse(ii, ui, Ui) {
            let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const Ri = await Wu._fromIdTokenResponse(ii, Ui, ei),
              Wi = DU(Ui);
            return new PU({
              user: Ri,
              providerId: Wi,
              _tokenResponse: Ui,
              operationType: ui
            })
          }
          static async _forOperation(ii, ui, Ui) {
            await ii._updateTokensIfNecessary(Ui, !0);
            const ei = DU(Ui);
            return new PU({
              user: ii,
              providerId: ei,
              _tokenResponse: Ui,
              operationType: ui
            })
          }
        }

        function DU(ii) {
          return ii.providerId ? ii.providerId : "phoneNumber" in ii ? "phone" : null
        }
        async function ZU(ii) {
          var ui;
          const Ui = Eu(ii);
          if (await Ui._initializationPromise, null === (ui = Ui.currentUser) || void 0 === ui ? void 0 : ui.isAnonymous) return new PU({
            user: Ui.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const ei = await SU(Ui, {
              returnSecureToken: !0
            }),
            Ri = await PU._fromIdTokenResponse(Ui, "signIn", ei, !0);
          return await Ui._updateCurrentUser(Ri.user), Ri
        }
        class XU extends ei.g {
          constructor(ii, ui, Ui, ei) {
            var Ri;
            super(ui.code, ui.message), this.operationType = Ui, this.user = ei, Object.setPrototypeOf(this, XU.prototype), this.customData = {
              appName: ii.name,
              tenantId: null !== (Ri = ii.tenantId) && void 0 !== Ri ? Ri : void 0,
              _serverResponse: ui.customData._serverResponse,
              operationType: Ui
            }
          }
          static _fromErrorAndOperation(ii, ui, Ui, ei) {
            return new XU(ii, ui, Ui, ei)
          }
        }

        function QU(ii, ui, Ui, ei) {
          return ("reauthenticate" === ui ? Ui._getReauthenticationResolver(ii) : Ui._getIdTokenResponse(ii)).catch((Ui => {
            if ("auth/multi-factor-auth-required" === Ui.code) throw XU._fromErrorAndOperation(ii, Ui, ui, ei);
            throw Ui
          }))
        }

        function zU(ii) {
          return new Set(ii.map((ii => {
            let {
              providerId: ui
            } = ii;
            return ui
          })).filter((ii => !!ii)))
        }
        async function YU(ii, ui) {
          const Ui = (0, ei.H)(ii);
          await sU(!0, Ui, ui);
          const {
            providerUserInfo: Ri
          } = await async function(ii, ui) {
            return ci(ii, "POST", "/v1/accounts:update", ui)
          }(Ui.auth, {
            idToken: await Ui.getIdToken(),
            deleteProvider: [ui]
          }), Wi = zU(Ri || []);
          return Ui.providerData = Ui.providerData.filter((ii => Wi.has(ii.providerId))), Wi.has("phone") || (Ui.phoneNumber = null), await Ui.auth._persistUserIfCurrent(Ui), Ui
        }
        async function dU(ii, ui) {
          let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const ei = await Li(ii, ui._linkToIdToken(ii.auth, await ii.getIdToken()), Ui);
          return PU._forOperation(ii, "link", ei)
        }
        async function sU(ii, ui, Ui) {
          await uu(ui);
          const ei = !1 === ii ? "provider-already-linked" : "no-such-provider";
          gi(zU(ui.providerData).has(Ui) === ii, ui.auth, ei)
        }
        async function OU(ii, ui) {
          let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: ei
          } = ii, Ri = "reauthenticate";
          try {
            const Wi = await Li(ii, QU(ei, Ri, ui, ii), Ui);
            gi(Wi.idToken, ei, "internal-error");
            const mi = Bi(Wi.idToken);
            gi(mi, ei, "internal-error");
            const {
              sub: li
            } = mi;
            return gi(ii.uid === li, ei, "user-mismatch"), PU._forOperation(ii, Ri, Wi)
          } catch (Wi) {
            throw "auth/user-not-found" === (null === Wi || void 0 === Wi ? void 0 : Wi.code) && si(ei, "user-mismatch"), Wi
          }
        }
        async function tU(ii, ui) {
          let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const ei = "signIn",
            Ri = await QU(ii, ei, ui),
            Wi = await PU._fromIdTokenResponse(ii, ei, Ri);
          return Ui || await ii._updateCurrentUser(Wi.user), Wi
        }
        async function TU(ii, ui) {
          return tU(Eu(ii), ui)
        }
        async function qU(ii, ui) {
          const Ui = (0, ei.H)(ii);
          return await sU(!1, Ui, ui.providerId), dU(Ui, ui)
        }
        async function hU(ii, ui) {
          return OU((0, ei.H)(ii), ui)
        }
        async function gU(ii, ui) {
          const Ui = Eu(ii),
            ei = await async function(ii, ui) {
              return Fi(ii, "POST", "/v1/accounts:signInWithCustomToken", Ki(ii, ui))
            }(Ui, {
              token: ui,
              returnSecureToken: !0
            }), Ri = await PU._fromIdTokenResponse(Ui, "signIn", ei);
          return await Ui._updateCurrentUser(Ri.user), Ri
        }
        class rU {
          constructor(ii, ui) {
            this.factorId = ii, this.uid = ui.mfaEnrollmentId, this.enrollmentTime = new Date(ui.enrolledAt).toUTCString(), this.displayName = ui.displayName
          }
          static _fromServerResponse(ii, ui) {
            return "phoneInfo" in ui ? kU._fromServerResponse(ii, ui) : "totpInfo" in ui ? jU._fromServerResponse(ii, ui) : si(ii, "internal-error")
          }
        }
        class kU extends rU {
          constructor(ii) {
            super("phone", ii), this.phoneNumber = ii.phoneInfo
          }
          static _fromServerResponse(ii, ui) {
            return new kU(ui)
          }
        }
        class jU extends rU {
          constructor(ii) {
            super("totp", ii)
          }
          static _fromServerResponse(ii, ui) {
            return new jU(ui)
          }
        }

        function nU(ii, ui, Ui) {
          var ei;
          gi((null === (ei = Ui.url) || void 0 === ei ? void 0 : ei.length) > 0, ii, "invalid-continue-uri"), gi("undefined" === typeof Ui.dynamicLinkDomain || Ui.dynamicLinkDomain.length > 0, ii, "invalid-dynamic-link-domain"), ui.continueUrl = Ui.url, ui.dynamicLinkDomain = Ui.dynamicLinkDomain, ui.canHandleCodeInApp = Ui.handleCodeInApp, Ui.iOS && (gi(Ui.iOS.bundleId.length > 0, ii, "missing-ios-bundle-id"), ui.iOSBundleId = Ui.iOS.bundleId), Ui.android && (gi(Ui.android.packageName.length > 0, ii, "missing-android-pkg-name"), ui.androidInstallApp = Ui.android.installApp, ui.androidMinimumVersionCode = Ui.android.minimumVersion, ui.androidPackageName = Ui.android.packageName)
        }
        async function VU(ii, ui, Ui) {
          var ei;
          const Ri = Eu(ii),
            Wi = {
              requestType: "PASSWORD_RESET",
              email: ui,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (ei = Ri._getRecaptchaConfig()) || void 0 === ei ? void 0 : ei.emailPasswordEnabled) {
            const ii = await nu(Ri, Wi, "getOobCode", !0);
            Ui && nU(Ri, ii, Ui), await Mu(Ri, ii)
          } else Ui && nU(Ri, Wi, Ui), await Mu(Ri, Wi).catch((async ii => {
            if ("auth/missing-recaptcha-token" !== ii.code) return Promise.reject(ii);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const ii = await nu(Ri, Wi, "getOobCode", !0);
              Ui && nU(Ri, ii, Ui), await Mu(Ri, ii)
            }
          }))
        }
        async function HU(ii, ui, Ui) {
          await Fu((0, ei.H)(ii), {
            oobCode: ui,
            newPassword: Ui
          })
        }
        async function EU(ii, ui) {
          await async function(ii, ui) {
            return ci(ii, "POST", "/v1/accounts:update", Ki(ii, ui))
          }((0, ei.H)(ii), {
            oobCode: ui
          })
        }
        async function fU(ii, ui) {
          const Ui = (0, ei.H)(ii),
            Ri = await Fu(Ui, {
              oobCode: ui
            }),
            Wi = Ri.requestType;
          switch (gi(Wi, Ui, "internal-error"), Wi) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              gi(Ri.newEmail, Ui, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              gi(Ri.mfaInfo, Ui, "internal-error");
            default:
              gi(Ri.email, Ui, "internal-error")
          }
          let mi = null;
          return Ri.mfaInfo && (mi = rU._fromServerResponse(Eu(Ui), Ri.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === Ri.requestType ? Ri.newEmail : Ri.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === Ri.requestType ? Ri.email : Ri.newEmail) || null,
              multiFactorInfo: mi
            },
            operation: Wi
          }
        }
        async function NU(ii, ui) {
          const {
            data: Ui
          } = await fU((0, ei.H)(ii), ui);
          return Ui.email
        }
        async function yU(ii, ui, Ui) {
          var ei;
          const Ri = Eu(ii),
            Wi = {
              returnSecureToken: !0,
              email: ui,
              password: Ui,
              clientType: "CLIENT_TYPE_WEB"
            };
          let mi;
          if (null === (ei = Ri._getRecaptchaConfig()) || void 0 === ei ? void 0 : ei.emailPasswordEnabled) {
            const ii = await nu(Ri, Wi, "signUpPassword");
            mi = SU(Ri, ii)
          } else mi = SU(Ri, Wi).catch((async ii => {
            if ("auth/missing-recaptcha-token" === ii.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const ii = await nu(Ri, Wi, "signUpPassword");
              return SU(Ri, ii)
            }
            return Promise.reject(ii)
          }));
          const li = await mi.catch((ii => Promise.reject(ii))),
            Gi = await PU._fromIdTokenResponse(Ri, "signIn", li);
          return await Ri._updateCurrentUser(Gi.user), Gi
        }

        function KU(ii, ui, Ui) {
          return TU((0, ei.H)(ii), uU.credential(ui, Ui))
        }
        async function cU(ii, ui, Ui) {
          var ei;
          const Ri = Eu(ii),
            Wi = {
              requestType: "EMAIL_SIGNIN",
              email: ui,
              clientType: "CLIENT_TYPE_WEB"
            };

          function mi(ii, ui) {
            gi(ui.handleCodeInApp, Ri, "argument-error"), ui && nU(Ri, ii, ui)
          }
          if (null === (ei = Ri._getRecaptchaConfig()) || void 0 === ei ? void 0 : ei.emailPasswordEnabled) {
            const ii = await nu(Ri, Wi, "getOobCode", !0);
            mi(ii, Ui), await bu(Ri, ii)
          } else mi(Wi, Ui), await bu(Ri, Wi).catch((async ii => {
            if ("auth/missing-recaptcha-token" !== ii.code) return Promise.reject(ii);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const ii = await nu(Ri, Wi, "getOobCode", !0);
              mi(ii, Ui), await bu(Ri, ii)
            }
          }))
        }

        function oU(ii, ui) {
          const Ui = Cu.parseLink(ui);
          return "EMAIL_SIGNIN" === (null === Ui || void 0 === Ui ? void 0 : Ui.operation)
        }
        async function FU(ii, ui, Ui) {
          const Ri = (0, ei.H)(ii),
            Wi = uU.credentialWithLink(ui, Ui || ji());
          return gi(Wi._tenantId === (Ri.tenantId || null), Ri, "tenant-id-mismatch"), TU(Ri, Wi)
        }
        async function xU(ii, ui) {
          const Ui = {
              identifier: ui,
              continueUri: ni() ? ji() : "http://localhost"
            },
            {
              signinMethods: Ri
            } = await async function(ii, ui) {
              return ci(ii, "POST", "/v1/accounts:createAuthUri", Ki(ii, ui))
            }((0, ei.H)(ii), Ui);
          return Ri || []
        }
        async function aU(ii, ui) {
          const Ui = (0, ei.H)(ii),
            Ri = {
              requestType: "VERIFY_EMAIL",
              idToken: await ii.getIdToken()
            };
          ui && nU(Ui.auth, Ri, ui);
          const {
            email: Wi
          } = await async function(ii, ui) {
            return Au(ii, ui)
          }(Ui.auth, Ri);
          Wi !== ii.email && await ii.reload()
        }
        async function AU(ii, ui, Ui) {
          const Ri = (0, ei.H)(ii),
            Wi = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await ii.getIdToken(),
              newEmail: ui
            };
          Ui && nU(Ri.auth, Wi, Ui);
          const {
            email: mi
          } = await async function(ii, ui) {
            return Au(ii, ui)
          }(Ri.auth, Wi);
          mi !== ii.email && await ii.reload()
        }
        async function MU(ii, ui) {
          let {
            displayName: Ui,
            photoURL: Ri
          } = ui;
          if (void 0 === Ui && void 0 === Ri) return;
          const Wi = (0, ei.H)(ii),
            mi = {
              idToken: await Wi.getIdToken(),
              displayName: Ui,
              photoUrl: Ri,
              returnSecureToken: !0
            },
            li = await Li(Wi, async function(ii, ui) {
              return ci(ii, "POST", "/v1/accounts:update", ui)
            }(Wi.auth, mi));
          Wi.displayName = li.displayName || null, Wi.photoURL = li.photoUrl || null;
          const Gi = Wi.providerData.find((ii => {
            let {
              providerId: ui
            } = ii;
            return "password" === ui
          }));
          Gi && (Gi.displayName = Wi.displayName, Gi.photoURL = Wi.photoURL), await Wi._updateTokensIfNecessary(li)
        }

        function bU(ii, ui) {
          return wU((0, ei.H)(ii), ui, null)
        }

        function JU(ii, ui) {
          return wU((0, ei.H)(ii), null, ui)
        }
        async function wU(ii, ui, Ui) {
          const {
            auth: ei
          } = ii, Ri = {
            idToken: await ii.getIdToken(),
            returnSecureToken: !0
          };
          ui && (Ri.email = ui), Ui && (Ri.password = Ui);
          const Wi = await Li(ii, xu(ei, Ri));
          await ii._updateTokensIfNecessary(Wi, !0)
        }
        class BU {
          constructor(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = ii, this.providerId = ui, this.profile = Ui
          }
        }
        class pU extends BU {
          constructor(ii, ui, Ui, ei) {
            super(ii, ui, Ui), this.username = ei
          }
        }
        class LU extends BU {
          constructor(ii, ui) {
            super(ii, "facebook.com", ui)
          }
        }
        class CU extends pU {
          constructor(ii, ui) {
            super(ii, "github.com", ui, "string" === typeof(null === ui || void 0 === ui ? void 0 : ui.login) ? null === ui || void 0 === ui ? void 0 : ui.login : null)
          }
        }
        class ie extends BU {
          constructor(ii, ui) {
            super(ii, "google.com", ui)
          }
        }
        class ue extends pU {
          constructor(ii, ui, Ui) {
            super(ii, "twitter.com", ui, Ui)
          }
        }

        function Ue(ii) {
          const {
            user: ui,
            _tokenResponse: Ui
          } = ii;
          return ui.isAnonymous && !Ui ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(ii) {
            var ui, Ui;
            if (!ii) return null;
            const {
              providerId: ei
            } = ii, Ri = ii.rawUserInfo ? JSON.parse(ii.rawUserInfo) : {}, Wi = ii.isNewUser || "identitytoolkit#SignupNewUserResponse" === ii.kind;
            if (!ei && (null === ii || void 0 === ii ? void 0 : ii.idToken)) {
              const ei = null === (Ui = null === (ui = Bi(ii.idToken)) || void 0 === ui ? void 0 : ui.firebase) || void 0 === Ui ? void 0 : Ui.sign_in_provider;
              if (ei) return new BU(Wi, "anonymous" !== ei && "custom" !== ei ? ei : null)
            }
            if (!ei) return null;
            switch (ei) {
              case "facebook.com":
                return new LU(Wi, Ri);
              case "github.com":
                return new CU(Wi, Ri);
              case "google.com":
                return new ie(Wi, Ri);
              case "twitter.com":
                return new ue(Wi, Ri, ii.screenName || null);
              case "custom":
              case "anonymous":
                return new BU(Wi, null);
              default:
                return new BU(Wi, ei, Ri)
            }
          }(Ui)
        }

        function ee(ii, ui) {
          return (0, ei.H)(ii).setPersistence(ui)
        }

        function Re(ii) {
          return Eu(ii).initializeRecaptchaConfig()
        }

        function We(ii, ui, Ui, Ri) {
          return (0, ei.H)(ii).onIdTokenChanged(ui, Ui, Ri)
        }

        function me(ii, ui, Ui) {
          return (0, ei.H)(ii).beforeAuthStateChanged(ui, Ui)
        }

        function le(ii, ui, Ui, Ri) {
          return (0, ei.H)(ii).onAuthStateChanged(ui, Ui, Ri)
        }

        function Ge(ii) {
          (0, ei.H)(ii).useDeviceLanguage()
        }

        function Ie(ii, ui) {
          return (0, ei.H)(ii).updateCurrentUser(ui)
        }

        function ve(ii) {
          return (0, ei.H)(ii).signOut()
        }
        async function Se(ii) {
          return (0, ei.H)(ii).delete()
        }
        class Pe {
          constructor(ii, ui, Ui) {
            this.type = ii, this.credential = ui, this.auth = Ui
          }
          static _fromIdtoken(ii, ui) {
            return new Pe("enroll", ii, ui)
          }
          static _fromMfaPendingCredential(ii) {
            return new Pe("signin", ii)
          }
          toJSON() {
            const ii = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [ii]: this.credential
              }
            }
          }
          static fromJSON(ii) {
            var ui, Ui;
            if (null === ii || void 0 === ii ? void 0 : ii.multiFactorSession) {
              if (null === (ui = ii.multiFactorSession) || void 0 === ui ? void 0 : ui.pendingCredential) return Pe._fromMfaPendingCredential(ii.multiFactorSession.pendingCredential);
              if (null === (Ui = ii.multiFactorSession) || void 0 === Ui ? void 0 : Ui.idToken) return Pe._fromIdtoken(ii.multiFactorSession.idToken)
            }
            return null
          }
        }
        class De {
          constructor(ii, ui, Ui) {
            this.session = ii, this.hints = ui, this.signInResolver = Ui
          }
          static _fromError(ii, ui) {
            const Ui = Eu(ii),
              ei = ui.customData._serverResponse,
              Ri = (ei.mfaInfo || []).map((ii => rU._fromServerResponse(Ui, ii)));
            gi(ei.mfaPendingCredential, Ui, "internal-error");
            const Wi = Pe._fromMfaPendingCredential(ei.mfaPendingCredential);
            return new De(Wi, Ri, (async ii => {
              const Ri = await ii._process(Ui, Wi);
              delete ei.mfaInfo, delete ei.mfaPendingCredential;
              const mi = Object.assign(Object.assign({}, ei), {
                idToken: Ri.idToken,
                refreshToken: Ri.refreshToken
              });
              switch (ui.operationType) {
                case "signIn":
                  const ii = await PU._fromIdTokenResponse(Ui, ui.operationType, mi);
                  return await Ui._updateCurrentUser(ii.user), ii;
                case "reauthenticate":
                  return gi(ui.user, Ui, "internal-error"), PU._forOperation(ui.user, ui.operationType, mi);
                default:
                  si(Ui, "internal-error")
              }
            }))
          }
          async resolveSignIn(ii) {
            const ui = ii;
            return this.signInResolver(ui)
          }
        }

        function Ze(ii, ui) {
          var Ui;
          const Ri = (0, ei.H)(ii),
            Wi = ui;
          return gi(ui.customData.operationType, Ri, "argument-error"), gi(null === (Ui = Wi.customData._serverResponse) || void 0 === Ui ? void 0 : Ui.mfaPendingCredential, Ri, "argument-error"), De._fromError(Ri, Wi)
        }
        class Xe {
          constructor(ii) {
            this.user = ii, this.enrolledFactors = [], ii._onReload((ui => {
              ui.mfaInfo && (this.enrolledFactors = ui.mfaInfo.map((ui => rU._fromServerResponse(ii.auth, ui))))
            }))
          }
          static _fromUser(ii) {
            return new Xe(ii)
          }
          async getSession() {
            return Pe._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(ii, ui) {
            const Ui = ii,
              ei = await this.getSession(),
              Ri = await Li(this.user, Ui._process(this.user.auth, ei, ui));
            return await this.user._updateTokensIfNecessary(Ri), this.user.reload()
          }
          async unenroll(ii) {
            const ui = "string" === typeof ii ? ii : ii.uid,
              Ui = await this.user.getIdToken();
            try {
              const ii = await Li(this.user, (ei = this.user.auth, Ri = {
                idToken: Ui,
                mfaEnrollmentId: ui
              }, ci(ei, "POST", "/v2/accounts/mfaEnrollment:withdraw", Ki(ei, Ri))));
              this.enrolledFactors = this.enrolledFactors.filter((ii => {
                let {
                  uid: Ui
                } = ii;
                return Ui !== ui
              })), await this.user._updateTokensIfNecessary(ii), await this.user.reload()
            } catch (Wi) {
              throw Wi
            }
            var ei, Ri
          }
        }
        const Qe = new WeakMap;

        function ze(ii) {
          const ui = (0, ei.H)(ii);
          return Qe.has(ui) || Qe.set(ui, Xe._fromUser(ui)), Qe.get(ui)
        }
        const Ye = "__sak";
        class de {
          constructor(ii, ui) {
            this.storageRetriever = ii, this.type = ui
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Ye, "1"), this.storage.removeItem(Ye), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (ii) {
              return Promise.resolve(!1)
            }
          }
          _set(ii, ui) {
            return this.storage.setItem(ii, JSON.stringify(ui)), Promise.resolve()
          }
          _get(ii) {
            const ui = this.storage.getItem(ii);
            return Promise.resolve(ui ? JSON.parse(ui) : null)
          }
          _remove(ii) {
            return this.storage.removeItem(ii), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class se extends de {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (ii, ui) => this.onStorageEvent(ii, ui), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const ii = (0, ei.J)();
              return Zu(ii) || su(ii)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (ii) {
                return !1
              }
            }(), this.fallbackToPolling = Ou(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(ii) {
            for (const ui of Object.keys(this.listeners)) {
              const Ui = this.storage.getItem(ui),
                ei = this.localCache[ui];
              Ui !== ei && ii(ui, ei, Ui)
            }
          }
          onStorageEvent(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!ii.key) return void this.forAllChangedKeys(((ii, ui, Ui) => {
              this.notifyListeners(ii, Ui)
            }));
            const Ui = ii.key;
            if (ui ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const ei = this.storage.getItem(Ui);
              if (ii.newValue !== ei) null !== ii.newValue ? this.storage.setItem(Ui, ii.newValue) : this.storage.removeItem(Ui);
              else if (this.localCache[Ui] === ii.newValue && !ui) return
            }
            const Ri = () => {
                const ii = this.storage.getItem(Ui);
                (ui || this.localCache[Ui] !== ii) && this.notifyListeners(Ui, ii)
              },
              Wi = this.storage.getItem(Ui);
            (0, ei.R)() && 10 === document.documentMode && Wi !== ii.newValue && ii.newValue !== ii.oldValue ? setTimeout(Ri, 10) : Ri()
          }
          notifyListeners(ii, ui) {
            this.localCache[ii] = ui;
            const Ui = this.listeners[ii];
            if (Ui)
              for (const ei of Array.from(Ui)) ei(ui ? JSON.parse(ui) : ui)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((ii, ui, Ui) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: ii,
                  oldValue: ui,
                  newValue: Ui
                }), !0)
              }))
            }), 1e3)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          attachListener() {
            window.addEventListener("storage", this.boundEventHandler)
          }
          detachListener() {
            window.removeEventListener("storage", this.boundEventHandler)
          }
          _addListener(ii, ui) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[ii] || (this.listeners[ii] = new Set, this.localCache[ii] = this.storage.getItem(ii)), this.listeners[ii].add(ui)
          }
          _removeListener(ii, ui) {
            this.listeners[ii] && (this.listeners[ii].delete(ui), 0 === this.listeners[ii].size && delete this.listeners[ii]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(ii, ui) {
            await super._set(ii, ui), this.localCache[ii] = JSON.stringify(ui)
          }
          async _get(ii) {
            const ui = await super._get(ii);
            return this.localCache[ii] = JSON.stringify(ui), ui
          }
          async _remove(ii) {
            await super._remove(ii), delete this.localCache[ii]
          }
        }
        se.type = "LOCAL";
        const Oe = se;
        class te extends de {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(ii, ui) {}
          _removeListener(ii, ui) {}
        }
        te.type = "SESSION";
        const Te = te;
        class qe {
          constructor(ii) {
            this.eventTarget = ii, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(ii) {
            const ui = this.receivers.find((ui => ui.isListeningto(ii)));
            if (ui) return ui;
            const Ui = new qe(ii);
            return this.receivers.push(Ui), Ui
          }
          isListeningto(ii) {
            return this.eventTarget === ii
          }
          async handleEvent(ii) {
            const ui = ii,
              {
                eventId: Ui,
                eventType: ei,
                data: Ri
              } = ui.data,
              Wi = this.handlersMap[ei];
            if (!(null === Wi || void 0 === Wi ? void 0 : Wi.size)) return;
            ui.ports[0].postMessage({
              status: "ack",
              eventId: Ui,
              eventType: ei
            });
            const mi = Array.from(Wi).map((async ii => ii(ui.origin, Ri))),
              li = await
            function(ii) {
              return Promise.all(ii.map((async ii => {
                try {
                  return {
                    fulfilled: !0,
                    value: await ii
                  }
                } catch (ui) {
                  return {
                    fulfilled: !1,
                    reason: ui
                  }
                }
              })))
            }(mi);
            ui.ports[0].postMessage({
              status: "done",
              eventId: Ui,
              eventType: ei,
              response: li
            })
          }
          _subscribe(ii, ui) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[ii] || (this.handlersMap[ii] = new Set), this.handlersMap[ii].add(ui)
          }
          _unsubscribe(ii, ui) {
            this.handlersMap[ii] && ui && this.handlersMap[ii].delete(ui), ui && 0 !== this.handlersMap[ii].size || delete this.handlersMap[ii], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function he() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            Ui = "";
          for (let ei = 0; ei < ui; ei++) Ui += Math.floor(10 * Math.random());
          return ii + Ui
        }
        qe.receivers = [];
        class ge {
          constructor(ii) {
            this.target = ii, this.handlers = new Set
          }
          removeMessageHandler(ii) {
            ii.messageChannel && (ii.messageChannel.port1.removeEventListener("message", ii.GP), ii.messageChannel.port1.close()), this.handlers.delete(ii)
          }
          async _send(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const ei = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!ei) throw new Error("connection_unavailable");
            let Ri, Wi;
            return new Promise(((mi, li) => {
              const Gi = he("", 20);
              ei.port1.start();
              const Ii = setTimeout((() => {
                li(new Error("unsupported_event"))
              }), Ui);
              Wi = {
                messageChannel: ei,
                GP(ii) {
                  const ui = ii;
                  if (ui.data.eventId === Gi) switch (ui.data.status) {
                    case "ack":
                      clearTimeout(Ii), Ri = setTimeout((() => {
                        li(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(Ri), mi(ui.data.response);
                      break;
                    default:
                      clearTimeout(Ii), clearTimeout(Ri), li(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Wi), ei.port1.addEventListener("message", Wi.GP), this.target.postMessage({
                eventType: ii,
                eventId: Gi,
                data: ui
              }, [ei.port2])
            })).finally((() => {
              Wi && this.removeMessageHandler(Wi)
            }))
          }
        }

        function re() {
          return window
        }

        function ke() {
          return "undefined" !== typeof re().WorkerGlobalScope && "function" === typeof re().importScripts
        }
        const je = "firebaseLocalStorageDb",
          ne = "firebaseLocalStorage",
          Ve = "fbase_key";
        class He {
          constructor(ii) {
            this.request = ii
          }
          toPromise() {
            return new Promise(((ii, ui) => {
              this.request.addEventListener("success", (() => {
                ii(this.request.result)
              })), this.request.addEventListener("error", (() => {
                ui(this.request.error)
              }))
            }))
          }
        }

        function Ee(ii, ui) {
          return ii.transaction([ne], ui ? "readwrite" : "readonly").objectStore(ne)
        }

        function fe() {
          const ii = indexedDB.open(je, 1);
          return new Promise(((ui, Ui) => {
            ii.addEventListener("error", (() => {
              Ui(ii.error)
            })), ii.addEventListener("upgradeneeded", (() => {
              const ui = ii.result;
              try {
                ui.createObjectStore(ne, {
                  keyPath: Ve
                })
              } catch (ei) {
                Ui(ei)
              }
            })), ii.addEventListener("success", (async () => {
              const Ui = ii.result;
              Ui.objectStoreNames.contains(ne) ? ui(Ui) : (Ui.close(), await
                function() {
                  const ii = indexedDB.deleteDatabase(je);
                  return new He(ii).toPromise()
                }(), ui(await fe()))
            }))
          }))
        }
        async function Ne(ii, ui, Ui) {
          const ei = Ee(ii, !0).put({
            [Ve]: ui,
            value: Ui
          });
          return new He(ei).toPromise()
        }

        function ye(ii, ui) {
          const Ui = Ee(ii, !0).delete(ui);
          return new He(Ui).toPromise()
        }
        class Ke {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await fe()), this.db
          }
          async _withRetries(ii) {
            let ui = 0;
            for (;;) try {
              const ui = await this._openDb();
              return await ii(ui)
            } catch (Ui) {
              if (ui++ > 3) throw Ui;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return ke() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = qe._getInstance(ke() ? self : null), this.receiver._subscribe("keyChanged", (async (ii, ui) => ({
              keyProcessed: (await this._poll()).includes(ui.key)
            }))), this.receiver._subscribe("ping", (async (ii, ui) => ["keyChanged"]))
          }
          async initializeSender() {
            var ii, ui;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (ii) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new ge(this.activeServiceWorker);
            const Ui = await this.sender._send("ping", {}, 800);
            Ui && (null === (ii = Ui[0]) || void 0 === ii ? void 0 : ii.fulfilled) && (null === (ui = Ui[0]) || void 0 === ui ? void 0 : ui.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(ii) {
            if (this.sender && this.activeServiceWorker && function() {
                var ii;
                return (null === (ii = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === ii ? void 0 : ii.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: ii
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (ui) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const ii = await fe();
              return await Ne(ii, Ye, "1"), await ye(ii, Ye), !0
            } catch (ii) {}
            return !1
          }
          async _withPendingWrite(ii) {
            this.pendingWrites++;
            try {
              await ii()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(ii, ui) {
            return this._withPendingWrite((async () => (await this._withRetries((Ui => Ne(Ui, ii, ui))), this.localCache[ii] = ui, this.notifyServiceWorker(ii))))
          }
          async _get(ii) {
            const ui = await this._withRetries((ui => async function(ii, ui) {
              const Ui = Ee(ii, !1).get(ui),
                ei = await new He(Ui).toPromise();
              return void 0 === ei ? null : ei.value
            }(ui, ii)));
            return this.localCache[ii] = ui, ui
          }
          async _remove(ii) {
            return this._withPendingWrite((async () => (await this._withRetries((ui => ye(ui, ii))), delete this.localCache[ii], this.notifyServiceWorker(ii))))
          }
          async _poll() {
            const ii = await this._withRetries((ii => {
              const ui = Ee(ii, !1).getAll();
              return new He(ui).toPromise()
            }));
            if (!ii) return [];
            if (0 !== this.pendingWrites) return [];
            const ui = [],
              Ui = new Set;
            for (const {
                fbase_key: ei,
                value: Ri
              }
              of ii) Ui.add(ei), JSON.stringify(this.localCache[ei]) !== JSON.stringify(Ri) && (this.notifyListeners(ei, Ri), ui.push(ei));
            for (const ei of Object.keys(this.localCache)) this.localCache[ei] && !Ui.has(ei) && (this.notifyListeners(ei, null), ui.push(ei));
            return ui
          }
          notifyListeners(ii, ui) {
            this.localCache[ii] = ui;
            const Ui = this.listeners[ii];
            if (Ui)
              for (const ei of Array.from(Ui)) ei(ui)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(ii, ui) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[ii] || (this.listeners[ii] = new Set, this._get(ii)), this.listeners[ii].add(ui)
          }
          _removeListener(ii, ui) {
            this.listeners[ii] && (this.listeners[ii].delete(ui), 0 === this.listeners[ii].size && delete this.listeners[ii]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Ke.type = "LOCAL";
        const ce = Ke;
        const oe = 1e12;
        class Fe {
          constructor(ii) {
            this.auth = ii, this.counter = oe, this._widgets = new Map
          }
          render(ii, ui) {
            const Ui = this.counter;
            return this._widgets.set(Ui, new xe(ii, this.auth.name, ui || {})), this.counter++, Ui
          }
          reset(ii) {
            var ui;
            const Ui = ii || oe;
            null === (ui = this._widgets.get(Ui)) || void 0 === ui || ui.delete(), this._widgets.delete(Ui)
          }
          getResponse(ii) {
            var ui;
            const Ui = ii || oe;
            return (null === (ui = this._widgets.get(Ui)) || void 0 === ui ? void 0 : ui.getResponse()) || ""
          }
          async execute(ii) {
            var ui;
            const Ui = ii || oe;
            return null === (ui = this._widgets.get(Ui)) || void 0 === ui || ui.execute(), ""
          }
        }
        class xe {
          constructor(ii, ui, Ui) {
            this.params = Ui, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const ei = "string" === typeof ii ? document.getElementById(ii) : ii;
            gi(ei, "argument-error", {
              appName: ui
            }), this.container = ei, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(ii) {
                const ui = [],
                  Ui = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let ei = 0; ei < ii; ei++) ui.push(Ui.charAt(Math.floor(Math.random() * Ui.length)));
                return ui.join("")
              }(50);
              const {
                callback: ii,
                "expired-callback": ui
              } = this.params;
              if (ii) try {
                ii(this.responseToken)
              } catch (Ui) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, ui) try {
                  ui()
                } catch (Ui) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const ae = ku("rcb"),
          Ae = new Hi(3e4, 6e4);
        class Me {
          constructor() {
            var ii;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (ii = re().grecaptcha) || void 0 === ii ? void 0 : ii.render)
          }
          load(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return gi(function(ii) {
              return ii.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(ii)
            }(ui), ii, "argument-error"), this.shouldResolveImmediately(ui) && qu(re().grecaptcha) ? Promise.resolve(re().grecaptcha) : new Promise(((Ui, Ri) => {
              const Wi = re().setTimeout((() => {
                Ri(Oi(ii, "network-request-failed"))
              }), Ae.get());
              re()[ae] = () => {
                re().clearTimeout(Wi), delete re()[ae];
                const ei = re().grecaptcha;
                if (!ei || !qu(ei)) return void Ri(Oi(ii, "internal-error"));
                const mi = ei.render;
                ei.render = (ii, ui) => {
                  const Ui = mi(ii, ui);
                  return this.counter++, Ui
                }, this.hostLanguage = ui, Ui(ei)
              };
              ru(`https://www.google.com/recaptcha/api.js??${(0,ei.$)({onload:ae,render:"explicit",hl:ui})}`).catch((() => {
                clearTimeout(Wi), Ri(Oi(ii, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(ii) {
            var ui;
            return !!(null === (ui = re().grecaptcha) || void 0 === ui ? void 0 : ui.render) && (ii === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class be {
          async load(ii) {
            return new Fe(ii)
          }
          clearedOneInstance() {}
        }
        const Je = "recaptcha",
          we = {
            theme: "light",
            type: "image"
          };
        class Be {
          constructor(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, we),
              Ui = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = ui, this.type = Je, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Eu(Ui), this.isInvisible = "invisible" === this.parameters.size, gi("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const ei = "string" === typeof ii ? document.getElementById(ii) : ii;
            gi(ei, this.auth, "argument-error"), this.container = ei, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new be : new Me, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const ii = await this.render(),
              ui = this.getAssertedRecaptcha(),
              Ui = ui.getResponse(ii);
            return Ui || new Promise((Ui => {
              const ei = ii => {
                ii && (this.tokenChangeListeners.delete(ei), Ui(ii))
              };
              this.tokenChangeListeners.add(ei), this.isInvisible && ui.execute(ii)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (ii) {
              return Promise.reject(ii)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((ii => {
              throw this.renderPromise = null, ii
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((ii => {
              this.container.removeChild(ii)
            }))
          }
          validateStartingState() {
            gi(!this.parameters.sitekey, this.auth, "argument-error"), gi(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), gi("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(ii) {
            return ui => {
              if (this.tokenChangeListeners.forEach((ii => ii(ui))), "function" === typeof ii) ii(ui);
              else if ("string" === typeof ii) {
                const Ui = re()[ii];
                "function" === typeof Ui && Ui(ui)
              }
            }
          }
          assertNotDestroyed() {
            gi(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let ii = this.container;
              if (!this.isInvisible) {
                const ui = document.createElement("div");
                ii.appendChild(ui), ii = ui
              }
              this.widgetId = this.getAssertedRecaptcha().render(ii, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            gi(ni() && !ke(), this.auth, "internal-error"), await
            function() {
              let ii = null;
              return new Promise((ui => {
                "complete" !== document.readyState ? (ii = () => ui(), window.addEventListener("load", ii)) : ui()
              })).catch((ui => {
                throw ii && window.removeEventListener("load", ii), ui
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const ii = await async function(ii) {
              return (await ci(ii, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            gi(ii, this.auth, "internal-error"), this.parameters.sitekey = ii
          }
          getAssertedRecaptcha() {
            return gi(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class pe {
          constructor(ii, ui) {
            this.verificationId = ii, this.onConfirmation = ui
          }
          confirm(ii) {
            const ui = Lu._fromVerification(this.verificationId, ii);
            return this.onConfirmation(ui)
          }
        }
        async function Le(ii, ui, Ui) {
          const Ri = Eu(ii),
            Wi = await uR(Ri, ui, (0, ei.H)(Ui));
          return new pe(Wi, (ii => TU(Ri, ii)))
        }
        async function Ce(ii, ui, Ui) {
          const Ri = (0, ei.H)(ii);
          await sU(!1, Ri, "phone");
          const Wi = await uR(Ri.auth, ui, (0, ei.H)(Ui));
          return new pe(Wi, (ii => qU(Ri, ii)))
        }
        async function iR(ii, ui, Ui) {
          const Ri = (0, ei.H)(ii),
            Wi = await uR(Ri.auth, ui, (0, ei.H)(Ui));
          return new pe(Wi, (ii => hU(Ri, ii)))
        }
        async function uR(ii, ui, Ui) {
          var ei;
          const Ri = await Ui.verify();
          try {
            let Wi;
            if (gi("string" === typeof Ri, ii, "argument-error"), gi(Ui.type === Je, ii, "argument-error"), Wi = "string" === typeof ui ? {
                phoneNumber: ui
              } : ui, "session" in Wi) {
              const ui = Wi.session;
              if ("phoneNumber" in Wi) {
                gi("enroll" === ui.type, ii, "internal-error");
                const Ui = await
                function(ii, ui) {
                  return ci(ii, "POST", "/v2/accounts/mfaEnrollment:start", Ki(ii, ui))
                }(ii, {
                  idToken: ui.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Wi.phoneNumber,
                    recaptchaToken: Ri
                  }
                });
                return Ui.phoneSessionInfo.sessionInfo
              } {
                gi("signin" === ui.type, ii, "internal-error");
                const Ui = (null === (ei = Wi.multiFactorHint) || void 0 === ei ? void 0 : ei.uid) || Wi.multiFactorUid;
                gi(Ui, ii, "missing-multi-factor-info");
                const mi = await
                function(ii, ui) {
                  return ci(ii, "POST", "/v2/accounts/mfaSignIn:start", Ki(ii, ui))
                }(ii, {
                  mfaPendingCredential: ui.credential,
                  mfaEnrollmentId: Ui,
                  phoneSignInInfo: {
                    recaptchaToken: Ri
                  }
                });
                return mi.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: ui
              } = await async function(ii, ui) {
                return ci(ii, "POST", "/v1/accounts:sendVerificationCode", Ki(ii, ui))
              }(ii, {
                phoneNumber: Wi.phoneNumber,
                recaptchaToken: Ri
              });
              return ui
            }
          } finally {
            Ui._reset()
          }
        }
        async function UR(ii, ui) {
          await dU((0, ei.H)(ii), ui)
        }
        class eR {
          constructor(ii) {
            this.providerId = eR.PROVIDER_ID, this.auth = Eu(ii)
          }
          verifyPhoneNumber(ii, ui) {
            return uR(this.auth, ii, (0, ei.H)(ui))
          }
          static credential(ii, ui) {
            return Lu._fromVerification(ii, ui)
          }
          static credentialFromResult(ii) {
            const ui = ii;
            return eR.credentialFromTaggedObject(ui)
          }
          static credentialFromError(ii) {
            return eR.credentialFromTaggedObject(ii.customData || {})
          }
          static credentialFromTaggedObject(ii) {
            let {
              _tokenResponse: ui
            } = ii;
            if (!ui) return null;
            const {
              phoneNumber: Ui,
              temporaryProof: ei
            } = ui;
            return Ui && ei ? Lu._fromTokenResponse(Ui, ei) : null
          }
        }

        function RR(ii, ui) {
          return ui ? lu(ui) : (gi(ii._popupRedirectResolver, ii, "argument-error"), ii._popupRedirectResolver)
        }
        eR.PROVIDER_ID = "phone", eR.PHONE_SIGN_IN_METHOD = "phone";
        class WR extends ou {
          constructor(ii) {
            super("custom", "custom"), this.params = ii
          }
          _getIdTokenResponse(ii) {
            return wu(ii, this._buildIdpRequest())
          }
          _linkToIdToken(ii, ui) {
            return wu(ii, this._buildIdpRequest(ui))
          }
          _getReauthenticationResolver(ii) {
            return wu(ii, this._buildIdpRequest())
          }
          _buildIdpRequest(ii) {
            const ui = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return ii && (ui.idToken = ii), ui
          }
        }

        function mR(ii) {
          return tU(ii.auth, new WR(ii), ii.bypassAuthState)
        }

        function lR(ii) {
          const {
            auth: ui,
            user: Ui
          } = ii;
          return gi(Ui, ui, "internal-error"), OU(Ui, new WR(ii), ii.bypassAuthState)
        }
        async function GR(ii) {
          const {
            auth: ui,
            user: Ui
          } = ii;
          return gi(Ui, ui, "internal-error"), dU(Ui, new WR(ii), ii.bypassAuthState)
        }
        class IR {
          constructor(ii, ui, Ui, ei) {
            let Ri = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = ii, this.resolver = Ui, this.user = ei, this.bypassAuthState = Ri, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(ui) ? ui : [ui]
          }
          execute() {
            return new Promise((async (ii, ui) => {
              this.pendingPromise = {
                resolve: ii,
                reject: ui
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (Ui) {
                this.reject(Ui)
              }
            }))
          }
          async onAuthEvent(ii) {
            const {
              urlResponse: ui,
              sessionId: Ui,
              postBody: ei,
              tenantId: Ri,
              error: Wi,
              type: mi
            } = ii;
            if (Wi) return void this.reject(Wi);
            const li = {
              auth: this.auth,
              requestUri: ui,
              sessionId: Ui,
              tenantId: Ri || void 0,
              postBody: ei || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(mi)(li))
            } catch (Gi) {
              this.reject(Gi)
            }
          }
          onError(ii) {
            this.reject(ii)
          }
          getIdpTask(ii) {
            switch (ii) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return mR;
              case "linkViaPopup":
              case "linkViaRedirect":
                return GR;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return lR;
              default:
                si(this.auth, "internal-error")
            }
          }
          resolve(ii) {
            ki(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ii), this.unregisterAndCleanUp()
          }
          reject(ii) {
            ki(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ii), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const vR = new Hi(2e3, 1e4);
        async function SR(ii, ui, Ui) {
          const ei = Eu(ii);
          Ti(ii, ui, UU);
          const Ri = RR(ei, Ui);
          return new ZR(ei, "signInViaPopup", ui, Ri).executeNotNull()
        }
        async function PR(ii, ui, Ui) {
          const Ri = (0, ei.H)(ii);
          Ti(Ri.auth, ui, UU);
          const Wi = RR(Ri.auth, Ui);
          return new ZR(Ri.auth, "reauthViaPopup", ui, Wi, Ri).executeNotNull()
        }
        async function DR(ii, ui, Ui) {
          const Ri = (0, ei.H)(ii);
          Ti(Ri.auth, ui, UU);
          const Wi = RR(Ri.auth, Ui);
          return new ZR(Ri.auth, "linkViaPopup", ui, Wi, Ri).executeNotNull()
        }
        class ZR extends IR {
          constructor(ii, ui, Ui, ei, Ri) {
            super(ii, ui, ei, Ri), this.provider = Ui, this.authWindow = null, this.pollId = null, ZR.currentPopupAction && ZR.currentPopupAction.cancel(), ZR.currentPopupAction = this
          }
          async executeNotNull() {
            const ii = await this.execute();
            return gi(ii, this.auth, "internal-error"), ii
          }
          async onExecution() {
            ki(1 === this.filter.length, "Popup operations only handle one event");
            const ii = he();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], ii), this.authWindow.associatedEvent = ii, this.resolver._originValidation(this.auth).catch((ii => {
              this.reject(ii)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (ii => {
              ii || this.reject(Oi(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var ii;
            return (null === (ii = this.authWindow) || void 0 === ii ? void 0 : ii.associatedEvent) || null
          }
          cancel() {
            this.reject(Oi(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, ZR.currentPopupAction = null
          }
          pollUserCancellation() {
            const ii = () => {
              var ui, Ui;
              (null === (Ui = null === (ui = this.authWindow) || void 0 === ui ? void 0 : ui.window) || void 0 === Ui ? void 0 : Ui.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(Oi(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(ii, vR.get())
            };
            ii()
          }
        }
        ZR.currentPopupAction = null;
        const XR = "pendingRedirect",
          QR = new Map;
        class zR extends IR {
          constructor(ii, ui) {
            super(ii, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], ui, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let ii = QR.get(this.auth._key());
            if (!ii) {
              try {
                const ui = await async function(ii, ui) {
                  const Ui = OR(ui),
                    ei = sR(ii);
                  if (!await ei._isAvailable()) return !1;
                  const Ri = "true" === await ei._get(Ui);
                  return await ei._remove(Ui), Ri
                }(this.resolver, this.auth) ? await super.execute() : null;
                ii = () => Promise.resolve(ui)
              } catch (ui) {
                ii = () => Promise.reject(ui)
              }
              QR.set(this.auth._key(), ii)
            }
            return this.bypassAuthState || QR.set(this.auth._key(), (() => Promise.resolve(null))), ii()
          }
          async onAuthEvent(ii) {
            if ("signInViaRedirect" === ii.type) return super.onAuthEvent(ii);
            if ("unknown" !== ii.type) {
              if (ii.eventId) {
                const ui = await this.auth._redirectUserForId(ii.eventId);
                if (ui) return this.user = ui, super.onAuthEvent(ii);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function YR(ii, ui) {
          return sR(ii)._set(OR(ui), "true")
        }

        function dR(ii, ui) {
          QR.set(ii._key(), ui)
        }

        function sR(ii) {
          return lu(ii._redirectPersistence)
        }

        function OR(ii) {
          return vu(XR, ii.config.apiKey, ii.name)
        }

        function tR(ii, ui, Ui) {
          return async function(ii, ui, Ui) {
            const ei = Eu(ii);
            Ti(ii, ui, UU), await ei._initializationPromise;
            const Ri = RR(ei, Ui);
            return await YR(Ri, ei), Ri._openRedirect(ei, ui, "signInViaRedirect")
          }(ii, ui, Ui)
        }

        function TR(ii, ui, Ui) {
          return async function(ii, ui, Ui) {
            const Ri = (0, ei.H)(ii);
            Ti(Ri.auth, ui, UU), await Ri.auth._initializationPromise;
            const Wi = RR(Ri.auth, Ui);
            await YR(Wi, Ri.auth);
            const mi = await rR(Ri);
            return Wi._openRedirect(Ri.auth, ui, "reauthViaRedirect", mi)
          }(ii, ui, Ui)
        }

        function qR(ii, ui, Ui) {
          return async function(ii, ui, Ui) {
            const Ri = (0, ei.H)(ii);
            Ti(Ri.auth, ui, UU), await Ri.auth._initializationPromise;
            const Wi = RR(Ri.auth, Ui);
            await sU(!1, Ri, ui.providerId), await YR(Wi, Ri.auth);
            const mi = await rR(Ri);
            return Wi._openRedirect(Ri.auth, ui, "linkViaRedirect", mi)
          }(ii, ui, Ui)
        }
        async function hR(ii, ui) {
          return await Eu(ii)._initializationPromise, gR(ii, ui, !1)
        }
        async function gR(ii, ui) {
          let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const ei = Eu(ii),
            Ri = RR(ei, ui),
            Wi = new zR(ei, Ri, Ui),
            mi = await Wi.execute();
          return mi && !Ui && (delete mi.user._redirectEventId, await ei._persistUserIfCurrent(mi.user), await ei._setRedirectUser(null, ui)), mi
        }
        async function rR(ii) {
          const ui = he(`${ii.uid}:::`);
          return ii._redirectEventId = ui, await ii.auth._setRedirectUser(ii), await ii.auth._persistUserIfCurrent(ii), ui
        }
        class kR {
          constructor(ii) {
            this.auth = ii, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(ii) {
            this.consumers.add(ii), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, ii) && (this.sendToConsumer(this.queuedRedirectEvent, ii), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(ii) {
            this.consumers.delete(ii)
          }
          onEvent(ii) {
            if (this.hasEventBeenHandled(ii)) return !1;
            let ui = !1;
            return this.consumers.forEach((Ui => {
              this.isEventForConsumer(ii, Ui) && (ui = !0, this.sendToConsumer(ii, Ui), this.saveEventToCache(ii))
            })), this.hasHandledPotentialRedirect || ! function(ii) {
              switch (ii.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return nR(ii);
                default:
                  return !1
              }
            }(ii) || (this.hasHandledPotentialRedirect = !0, ui || (this.queuedRedirectEvent = ii, ui = !0)), ui
          }
          sendToConsumer(ii, ui) {
            var Ui;
            if (ii.error && !nR(ii)) {
              const ei = (null === (Ui = ii.error.code) || void 0 === Ui ? void 0 : Ui.split("auth/")[1]) || "internal-error";
              ui.onError(Oi(this.auth, ei))
            } else ui.onAuthEvent(ii)
          }
          isEventForConsumer(ii, ui) {
            const Ui = null === ui.eventId || !!ii.eventId && ii.eventId === ui.eventId;
            return ui.filter.includes(ii.type) && Ui
          }
          hasEventBeenHandled(ii) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(jR(ii))
          }
          saveEventToCache(ii) {
            this.cachedEventUids.add(jR(ii)), this.lastProcessedEventTime = Date.now()
          }
        }

        function jR(ii) {
          return [ii.type, ii.eventId, ii.sessionId, ii.tenantId].filter((ii => ii)).join("-")
        }

        function nR(ii) {
          let {
            type: ui,
            error: Ui
          } = ii;
          return "unknown" === ui && "auth/no-auth-event" === (null === Ui || void 0 === Ui ? void 0 : Ui.code)
        }
        const VR = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          HR = /^https?/;
        async function ER(ii) {
          if (ii.config.emulator) return;
          const {
            authorizedDomains: ui
          } = await async function(ii) {
            return ci(ii, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(ii);
          for (const ei of ui) try {
            if (fR(ei)) return
          } catch (Ui) {}
          si(ii, "unauthorized-domain")
        }

        function fR(ii) {
          const ui = ji(),
            {
              protocol: Ui,
              hostname: ei
            } = new URL(ui);
          if (ii.startsWith("chrome-extension://")) {
            const Ri = new URL(ii);
            return "" === Ri.hostname && "" === ei ? "chrome-extension:" === Ui && ii.replace("chrome-extension://", "") === ui.replace("chrome-extension://", "") : "chrome-extension:" === Ui && Ri.hostname === ei
          }
          if (!HR.test(Ui)) return !1;
          if (VR.test(ii)) return ei === ii;
          const Ri = ii.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + Ri + "|" + Ri + ")$", "i").test(ei)
        }
        const NR = new Hi(3e4, 6e4);

        function yR() {
          const ii = re().___jsl;
          if (null === ii || void 0 === ii ? void 0 : ii.H)
            for (const ui of Object.keys(ii.H))
              if (ii.H[ui].r = ii.H[ui].r || [], ii.H[ui].L = ii.H[ui].L || [], ii.H[ui].r = [...ii.H[ui].L], ii.CP)
                for (let Ui = 0; Ui < ii.CP.length; Ui++) ii.CP[Ui] = null
        }
        let KR = null;

        function cR(ii) {
          return KR = KR || function(ii) {
            return new Promise(((ui, Ui) => {
              var ei, Ri, Wi;

              function mi() {
                yR(), gapi.load("gapi.iframes", {
                  callback: () => {
                    ui(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    yR(), Ui(Oi(ii, "network-request-failed"))
                  },
                  timeout: NR.get()
                })
              }
              if (null === (Ri = null === (ei = re().gapi) || void 0 === ei ? void 0 : ei.iframes) || void 0 === Ri ? void 0 : Ri.Iframe) ui(gapi.iframes.getContext());
              else {
                if (!(null === (Wi = re().gapi) || void 0 === Wi ? void 0 : Wi.load)) {
                  const ui = ku("iframefcb");
                  return re()[ui] = () => {
                    gapi.load ? mi() : Ui(Oi(ii, "network-request-failed"))
                  }, ru(`https://apis.google.com/js/api.js?onload=${ui}`).catch((ii => Ui(ii)))
                }
                mi()
              }
            })).catch((ii => {
              throw KR = null, ii
            }))
          }(ii), KR
        }
        const oR = new Hi(5e3, 15e3),
          FR = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          xR = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function aR(ii) {
          const ui = ii.config;
          gi(ui.authDomain, ii, "auth-domain-config-required");
          const Ui = ui.emulator ? Ei(ui, "emulator/auth/iframe") : `https://${ii.config.authDomain}/__/auth/iframe`,
            Wi = {
              apiKey: ui.apiKey,
              appName: ii.name,
              v: Ri.d
            },
            mi = xR.get(ii.config.apiHost);
          mi && (Wi.eid = mi);
          const li = ii._getFrameworks();
          return li.length && (Wi.fw = li.join(",")), `${Ui}?${(0,ei.$)(Wi).slice(1)}`
        }
        const AR = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class MR {
          constructor(ii) {
            this.window = ii, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (ii) {}
          }
        }

        function bR(ii, ui, Ui) {
          let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const mi = Math.max((window.screen.availHeight - Wi) / 2, 0).toString(),
            li = Math.max((window.screen.availWidth - Ri) / 2, 0).toString();
          let Gi = "";
          const Ii = Object.assign(Object.assign({}, AR), {
              width: Ri.toString(),
              height: Wi.toString(),
              top: mi,
              left: li
            }),
            vi = (0, ei.J)().toLowerCase();
          Ui && (Gi = Xu(vi) ? "_blank" : Ui), Du(vi) && (ui = ui || "http://localhost", Ii.scrollbars = "yes");
          const Si = Object.entries(Ii).reduce(((ii, ui) => {
            let [Ui, ei] = ui;
            return `${ii}${Ui}=${ei},`
          }), "");
          if (function() {
              var ii;
              return su(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ei.J)()) && !!(null === (ii = window.navigator) || void 0 === ii ? void 0 : ii.standalone)
            }(vi) && "_self" !== Gi) return function(ii, ui) {
            const Ui = document.createElement("a");
            Ui.href = ii, Ui.target = ui;
            const ei = document.createEvent("MouseEvent");
            ei.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), Ui.dispatchEvent(ei)
          }(ui || "", Gi), new MR(null);
          const Pi = window.open(ui || "", Gi, Si);
          gi(Pi, ii, "popup-blocked");
          try {
            Pi.focus()
          } catch (Di) {}
          return new MR(Pi)
        }
        const JR = "__/auth/handler",
          wR = "emulator/auth/handler",
          BR = encodeURIComponent("fac");
        async function pR(ii, ui, Ui, Wi, mi, li) {
            gi(ii.config.authDomain, ii, "auth-domain-config-required"), gi(ii.config.apiKey, ii, "invalid-api-key");
            const Gi = {
              apiKey: ii.config.apiKey,
              appName: ii.name,
              authType: Ui,
              redirectUrl: Wi,
              v: Ri.d,
              eventId: mi
            };
            if (ui instanceof UU) {
              ui.setDefaultLanguage(ii.languageCode), Gi.providerId = ui.providerId || "", (0, ei.Q)(ui.getCustomParameters()) || (Gi.customParameters = JSON.stringify(ui.getCustomParameters()));
              for (const [ii, ui] of Object.entries(li || {})) Gi[ii] = ui
            }
            if (ui instanceof eU) {
              const ii = ui.getScopes().filter((ii => "" !== ii));
              ii.length > 0 && (Gi.scopes = ii.join(","))
            }
            ii.tenantId && (Gi.tid = ii.tenantId);
            const Ii = Gi;
            for (const ei of Object.keys(Ii)) void 0 === Ii[ei] && delete Ii[ei];
            const vi = await ii._getAppCheckToken(),
              Si = vi ? `#${BR}=${encodeURIComponent(vi)}` : "";
            return `${function(ii){let{config:ui}=ii;if(!ui.emulator)return`
            https: //${ui.authDomain}/${JR}`;return Ei(ui,wR)}(ii)}?${(0,ei.$)(Ii).slice(1)}${Si}`}const LR="webStorageSupport";const CR=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Te,this._completeRedirectFn=gR,this._overrideRedirectResult=dR}async _openPopup(ii,ui,Ui,ei){var Ri;ki(null===(Ri=this.eventManagers[ii._key()])||void 0===Ri?void 0:Ri.manager,"_initialize() not called before _openPopup()");return bR(ii,await pR(ii,ui,Ui,ji(),ei),he())}async _openRedirect(ii,ui,Ui,ei){await this._originValidation(ii);return function(ii){re().location.href=ii}(await pR(ii,ui,Ui,ji(),ei)),new Promise((()=>{}))}_initialize(ii){const ui=ii._key();if(this.eventManagers[ui]){const{manager:ii,promise:Ui}=this.eventManagers[ui];return ii?Promise.resolve(ii):(ki(Ui,"If manager is not set, promise should be"),Ui)}const Ui=this.initAndGetManager(ii);return this.eventManagers[ui]={promise:Ui},Ui.catch((()=>{delete this.eventManagers[ui]})),Ui}async initAndGetManager(ii){const ui=await async function(ii){const ui=await cR(ii),Ui=re().gapi;return gi(Ui,ii,"internal-error"),ui.open({where:document.body,url:aR(ii),messageHandlersFilter:Ui.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:FR,dontclear:!0},(ui=>new Promise((async(Ui,ei)=>{await ui.restyle({setHideOnLeave:!1});const Ri=Oi(ii,"network-request-failed"),Wi=re().setTimeout((()=>{ei(Ri)}),oR.get());function mi(){re().clearTimeout(Wi),Ui(ui)}ui.ping(mi).then(mi,(()=>{ei(Ri)}))}))))}(ii),Ui=new kR(ii);return ui.register("authEvent",(ui=>{gi(null===ui||void 0===ui?void 0:ui.authEvent,ii,"invalid-auth-event");return{status:Ui.onEvent(ui.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[ii._key()]={manager:Ui},this.iframes[ii._key()]=ui,Ui}_isIframeWebStorageSupported(ii,ui){this.iframes[ii._key()].send(LR,{type:LR},(Ui=>{var ei;const Ri=null===(ei=null===Ui||void 0===Ui?void 0:Ui[0])||void 0===ei?void 0:ei[LR];void 0!==Ri&&ui(!!Ri),si(ii,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(ii){const ui=ii._key();return this.originValidationPromises[ui]||(this.originValidationPromises[ui]=ER(ii)),this.originValidationPromises[ui]}get _shouldInitProactively(){return Ou()||Zu()||su()}};class iW{constructor(ii){this.factorId=ii}_process(ii,ui,Ui){switch(ui.type){case"enroll":return this._finalizeEnroll(ii,ui.credential,Ui);case"signin":return this._finalizeSignIn(ii,ui.credential);default:return ri("unexpected MultiFactorSessionType")}}}class uW extends iW{constructor(ii){super("phone"),this.credential=ii}static _fromCredential(ii){return new uW(ii)}_finalizeEnroll(ii,ui,Ui){return function(ii,ui){return ci(ii,"POST","/v2/accounts/mfaEnrollment:finalize",Ki(ii,ui))}(ii,{idToken:ui,displayName:Ui,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(ii,ui){return function(ii,ui){return ci(ii,"POST","/v2/accounts/mfaSignIn:finalize",Ki(ii,ui))}(ii,{mfaPendingCredential:ui,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class UW{constructor(){}static assertion(ii){return uW._fromCredential(ii)}}UW.FACTOR_ID="phone";class eW{static assertionForEnrollment(ii,ui){return RW._fromSecret(ii,ui)}static assertionForSignIn(ii,ui){return RW._fromEnrollmentId(ii,ui)}static async generateSecret(ii){const ui=ii;gi("undefined"!==typeof ui.auth,"internal-error");const Ui=await(ei=ui.auth,Ri={idToken:ui.credential,totpEnrollmentInfo:{}},ci(ei,"POST","/v2/accounts/mfaEnrollment:start",Ki(ei,Ri)));var ei,Ri;return WW._fromStartTotpMfaEnrollmentResponse(Ui,ui.auth)}}eW.FACTOR_ID="totp";class RW extends iW{constructor(ii,ui,Ui){super("totp"),this.otp=ii,this.enrollmentId=ui,this.secret=Ui}static _fromSecret(ii,ui){return new RW(ui,void 0,ii)}static _fromEnrollmentId(ii,ui){return new RW(ui,ii)}async _finalizeEnroll(ii,ui,Ui){return gi("undefined"!==typeof this.secret,ii,"argument-error"),function(ii,ui){return ci(ii,"POST","/v2/accounts/mfaEnrollment:finalize",Ki(ii,ui))}(ii,{idToken:ui,displayName:Ui,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(ii,ui){gi(void 0!==this.enrollmentId&&void 0!==this.otp,ii,"argument-error");const Ui={verificationCode:this.otp};return function(ii,ui){return ci(ii,"POST","/v2/accounts/mfaSignIn:finalize",Ki(ii,ui))}(ii,{mfaPendingCredential:ui,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:Ui})}}class WW{constructor(ii,ui,Ui,ei,Ri,Wi,mi){this.sessionInfo=Wi,this.auth=mi,this.secretKey=ii,this.hashingAlgorithm=ui,this.codeLength=Ui,this.codeIntervalSeconds=ei,this.enrollmentCompletionDeadline=Ri}static _fromStartTotpMfaEnrollmentResponse(ii,ui){return new WW(ii.totpSessionInfo.sharedSecretKey,ii.totpSessionInfo.hashingAlgorithm,ii.totpSessionInfo.verificationCodeLength,ii.totpSessionInfo.periodSec,new Date(ii.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),ii.totpSessionInfo.sessionInfo,ui)}_makeTotpVerificationInfo(ii){return{sessionInfo:this.sessionInfo,verificationCode:ii}}generateQrCodeUrl(ii,ui){var Ui;let ei=!1;return(mW(ii)||mW(ui))&&(ei=!0),ei&&(mW(ii)&&(ii=(null===(Ui=this.auth.currentUser)||void 0===Ui?void 0:Ui.email)||"unknownuser"),mW(ui)&&(ui=this.auth.name)),`otpauth://totp/${ui}:${ii}?secret=${this.secretKey}&issuer=${ui}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function mW(ii){return"undefined"===typeof ii||0===(null===ii||void 0===ii?void 0:ii.length)}var lW="@firebase/auth",GW="0.23.2";class IW{constructor(ii){this.auth=ii,this.internalListeners=new Map}getUid(){var ii;return this.assertAuthConfigured(),(null===(ii=this.auth.currentUser)||void 0===ii?void 0:ii.uid)||null}async getToken(ii){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(ii)}}addAuthTokenListener(ii){if(this.assertAuthConfigured(),this.internalListeners.has(ii))return;const ui=this.auth.onIdTokenChanged((ui=>{ii((null===ui||void 0===ui?void 0:ui.stsTokenManager.accessToken)||null)}));this.internalListeners.set(ii,ui),this.updateProactiveRefresh()}removeAuthTokenListener(ii){this.assertAuthConfigured();const ui=this.internalListeners.get(ii);ui&&(this.internalListeners.delete(ii),ui(),this.updateProactiveRefresh())}assertAuthConfigured(){gi(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const vW=(0,ei.F)("authIdTokenMaxAge")||300;let SW=null;const PW=ii=>async ui=>{const Ui=ui&&await ui.getIdTokenResult(),ei=Ui&&((new Date).getTime()-Date.parse(Ui.issuedAtTime))/1e3;if(ei&&ei>vW)return;const Ri=null===Ui||void 0===Ui?void 0:Ui.token;SW!==Ri&&(SW=Ri,await fetch(ii,{method:Ri?"POST":"DELETE",headers:Ri?{Authorization:`Bearer ${Ri}`}:{}}))};function DW(){let ii=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,Ri.I)();const ui=(0,Ri.u)(ii,"auth");if(ui.isInitialized())return ui.getImmediate();const Ui=Nu(ii,{popupRedirectResolver:CR,persistence:[ce,Oe,Te]}),Wi=(0,ei.F)("authTokenSyncURL");if(Wi){const ii=PW(Wi);me(Ui,ii,(()=>ii(Ui.currentUser))),We(Ui,(ui=>ii(ui)))}const mi=(0,ei.B)("auth");return mi&&yu(Ui,`http://${mi}`),Ui}var ZW;ZW="Browser",(0,Ri.y)(new li.h("auth",((ii,ui)=>{let{options:Ui}=ui;const ei=ii.getProvider("app").getImmediate(),Ri=ii.getProvider("heartbeat"),Wi=ii.getProvider("app-check-internal"),{apiKey:mi,authDomain:li}=ei.options;gi(mi&&!mi.includes(":"),"invalid-api-key",{appName:ei.name});const Gi={apiKey:mi,authDomain:li,clientPlatform:ZW,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:tu(ZW)},Ii=new Hu(ei,Ri,Wi,Gi);return function(ii,ui){const Ui=(null===ui||void 0===ui?void 0:ui.persistence)||[],ei=(Array.isArray(Ui)?Ui:[Ui]).map(lu);(null===ui||void 0===ui?void 0:ui.errorMap)&&ii._updateErrorMap(ui.errorMap),ii._initializeWithPersistence(ei,null===ui||void 0===ui?void 0:ui.popupRedirectResolver)}(Ii,Ui),Ii}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((ii,ui,Ui)=>{ii.getProvider("auth-internal").initialize()}))),(0,Ri.y)(new li.h("auth-internal",(ii=>(ii=>new IW(ii))(Eu(ii.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,Ri.P)(lW,GW,function(ii){switch(ii){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(ZW)),(0,Ri.P)(lW,GW,"esm2017")}};Object.freeze(modules);for(const ii in modules)Object.freeze(modules[ii]);