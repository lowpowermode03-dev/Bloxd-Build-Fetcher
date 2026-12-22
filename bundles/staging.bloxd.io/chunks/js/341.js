/*! For license information please see 72s1ex.341.5e5ea5c1.chunk.js.LICENSE.txt */
export const id = 341;
export const ids = [341];
export const modules = {
    43875: (II, LI, eI) => {
        eI.r(LI), eI.d(LI, {
          ActionCodeOperation: () => TI,
          ActionCodeURL: () => bL,
          AuthCredential: () => QL,
          AuthErrorCodes: () => BI,
          EmailAuthCredential: () => RL,
          EmailAuthProvider: () => oL,
          FacebookAuthProvider: () => Ae,
          FactorId: () => fI,
          GithubAuthProvider: () => ae,
          GoogleAuthProvider: () => Xe,
          OAuthCredential: () => tL,
          OAuthProvider: () => ee,
          OperationType: () => yI,
          PhoneAuthCredential: () => PL,
          PhoneAuthProvider: () => LX,
          PhoneMultiFactorGenerator: () => Ia,
          ProviderId: () => GI,
          RecaptchaVerifier: () => tA,
          SAMLAuthProvider: () => Se,
          SignInMethod: () => uI,
          TotpMultiFactorGenerator: () => La,
          TotpSecret: () => Aa,
          TwitterAuthProvider: () => fe,
          applyActionCode: () => De,
          beforeAuthStateChanged: () => XA,
          browserLocalPersistence: () => pA,
          browserPopupRedirectResolver: () => bX,
          browserSessionPersistence: () => dA,
          checkActionCode: () => Oe,
          confirmPasswordReset: () => ne,
          connectAuthEmulator: () => NL,
          createUserWithEmailAndPassword: () => Ne,
          debugErrorMap: () => vI,
          deleteUser: () => GA,
          fetchSignInMethodsForEmail: () => Ve,
          getAdditionalUserInfo: () => IA,
          getAuth: () => ya,
          getIdToken: () => RI,
          getIdTokenResult: () => qI,
          getMultiFactorResolver: () => TA,
          getRedirectResult: () => wX,
          inMemoryPersistence: () => SL,
          indexedDBLocalPersistence: () => jA,
          initializeAuth: () => ML,
          initializeRecaptchaConfig: () => eA,
          isSignInWithEmailLink: () => Qe,
          linkWithCredential: () => Ce,
          linkWithPhoneNumber: () => bA,
          linkWithPopup: () => yX,
          linkWithRedirect: () => CX,
          multiFactor: () => cA,
          onAuthStateChanged: () => aA,
          onIdTokenChanged: () => AA,
          parseActionCodeURL: () => kL,
          prodErrorMap: () => cI,
          reauthenticateWithCredential: () => we,
          reauthenticateWithPhoneNumber: () => kA,
          reauthenticateWithPopup: () => uX,
          reauthenticateWithRedirect: () => dX,
          reload: () => IL,
          sendEmailVerification: () => Ee,
          sendPasswordResetEmail: () => le,
          sendSignInLinkToEmail: () => je,
          setPersistence: () => LA,
          signInAnonymously: () => Te,
          signInWithCredential: () => de,
          signInWithCustomToken: () => me,
          signInWithEmailAndPassword: () => Ze,
          signInWithEmailLink: () => ie,
          signInWithPhoneNumber: () => PA,
          signInWithPopup: () => GX,
          signInWithRedirect: () => zX,
          signOut: () => fA,
          unlink: () => Je,
          updateCurrentUser: () => SA,
          updateEmail: () => re,
          updatePassword: () => Re,
          updatePhoneNumber: () => IX,
          updateProfile: () => Ye,
          useDeviceLanguage: () => KA,
          verifyBeforeUpdateEmail: () => xe,
          verifyPasswordResetCode: () => Me
        });
        var AI = eI(43859),
          XI = eI(43843);

        function aI(II, LI) {
          var eI = {};
          for (var AI in II) Object.prototype.hasOwnProperty.call(II, AI) && LI.indexOf(AI) < 0 && (eI[AI] = II[AI]);
          if (null != II && "function" === typeof Object.getOwnPropertySymbols) {
            var XI = 0;
            for (AI = Object.getOwnPropertySymbols(II); XI < AI.length; XI++) LI.indexOf(AI[XI]) < 0 && Object.prototype.propertyIsEnumerable.call(II, AI[XI]) && (eI[AI[XI]] = II[AI[XI]])
          }
          return eI
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var KI = eI(43862),
          SI = eI(43850);
        const fI = {
            PHONE: "phone",
            TOTP: "totp"
          },
          GI = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          uI = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          yI = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          TI = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function HI() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const vI = function() {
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
          cI = HI,
          JI = new AI.g("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          BI = {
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
          hI = new KI.e("@firebase/auth");

        function pI(II) {
          if (hI.logLevel <= KI.c.ERROR) {
            for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
            hI.error(`Auth (${XI.d}): ${II}`, ...eI)
          }
        }

        function zI(II) {
          for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
          throw mI(II, ...eI)
        }

        function dI(II) {
          for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
          return mI(II, ...eI)
        }

        function CI(II, LI, eI) {
          const XI = Object.assign(Object.assign({}, cI()), {
            [LI]: eI
          });
          return new AI.g("auth", "Firebase", XI).create(LI, {
            appName: II.name
          })
        }

        function wI(II, LI, eI) {
          if (!(LI instanceof eI)) throw eI.name !== LI.constructor.name && zI(II, "argument-error"), CI(II, "argument-error", `Type of ${LI.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function mI(II) {
          for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
          if ("string" !== typeof II) {
            const LI = eI[0],
              AI = [...eI.slice(1)];
            return AI[0] && (AI[0].appName = II.name), II._errorFactory.create(LI, ...AI)
          }
          return JI.create(II, ...eI)
        }

        function UI(II, LI) {
          if (!II) {
            for (var eI = arguments.length, AI = new Array(eI > 2 ? eI - 2 : 0), XI = 2; XI < eI; XI++) AI[XI - 2] = arguments[XI];
            throw mI(LI, ...AI)
          }
        }

        function sI(II) {
          const LI = "INTERNAL ASSERTION FAILED: " + II;
          throw pI(LI), new Error(LI)
        }

        function WI(II, LI) {
          II || sI(LI)
        }

        function FI() {
          var II;
          return "undefined" !== typeof self && (null === (II = self.location) || void 0 === II ? void 0 : II.href) || ""
        }

        function lI() {
          return "http:" === nI() || "https:" === nI()
        }

        function nI() {
          var II;
          return "undefined" !== typeof self && (null === (II = self.location) || void 0 === II ? void 0 : II.protocol) || null
        }
        class DI {
          constructor(II, LI) {
            this.shortDelay = II, this.longDelay = LI, WI(LI > II, "Short delay should be less than long delay!"), this.isMobile = (0, AI.cb)() || (0, AI.fb)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (lI() || (0, AI.U)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function OI(II, LI) {
          WI(II.emulator, "Emulator should always be set here");
          const {
            url: eI
          } = II.emulator;
          return LI ? `${eI}${LI.startsWith("/")?LI.slice(1):LI}` : eI
        }
        class MI {
          static initialize(II, LI, eI) {
            this.fetchImpl = II, LI && (this.headersImpl = LI), eI && (this.responseImpl = eI)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void sI("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void sI("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void sI("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const NI = {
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
          ZI = new DI(3e4, 6e4);

        function jI(II, LI) {
          return II.tenantId && !LI.tenantId ? Object.assign(Object.assign({}, LI), {
            tenantId: II.tenantId
          }) : LI
        }
        async function QI(II, LI, eI, XI) {
          return iI(II, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let aI = {},
              KI = {};
            XI && ("GET" === LI ? KI = XI : aI = {
              body: JSON.stringify(XI)
            });
            const SI = (0, AI.lb)(Object.assign({
                key: II.config.apiKey
              }, KI)).slice(1),
              fI = await II._getAdditionalHeaders();
            return fI["Content-Type"] = "application/json", II.languageCode && (fI["X-Firebase-Locale"] = II.languageCode), MI.fetch()(EI(II, II.config.apiHost, eI, SI), Object.assign({
              method: LI,
              headers: fI,
              referrerPolicy: "no-referrer"
            }, aI))
          }))
        }
        async function iI(II, LI, eI) {
          II._canInitEmulator = !1;
          const XI = Object.assign(Object.assign({}, NI), LI);
          try {
            const LI = new xI(II),
              AI = await Promise.race([eI(), LI.promise]);
            LI.clearNetworkTimeout();
            const aI = await AI.json();
            if ("needConfirmation" in aI) throw YI(II, "account-exists-with-different-credential", aI);
            if (AI.ok && !("errorMessage" in aI)) return aI;
            {
              const LI = AI.ok ? aI.errorMessage : aI.error.message,
                [eI, KI] = LI.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === eI) throw YI(II, "credential-already-in-use", aI);
              if ("EMAIL_EXISTS" === eI) throw YI(II, "email-already-in-use", aI);
              if ("USER_DISABLED" === eI) throw YI(II, "user-disabled", aI);
              const SI = XI[eI] || eI.toLowerCase().replace(/[_\s]+/g, "-");
              if (KI) throw CI(II, SI, KI);
              zI(II, SI)
            }
          } catch (aI) {
            if (aI instanceof AI.j) throw aI;
            zI(II, "network-request-failed", {
              message: String(aI)
            })
          }
        }
        async function VI(II, LI, eI, AI) {
          let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const aI = await QI(II, LI, eI, AI, XI);
          return "mfaPendingCredential" in aI && zI(II, "multi-factor-auth-required", {
            _serverResponse: aI
          }), aI
        }

        function EI(II, LI, eI, AI) {
          const XI = `${LI}${eI}?${AI}`;
          return II.config.emulator ? OI(II.config, XI) : `${II.config.apiScheme}://${XI}`
        }
        class xI {
          constructor(II) {
            this.auth = II, this.timer = null, this.promise = new Promise(((II, LI) => {
              this.timer = setTimeout((() => LI(dI(this.auth, "network-request-failed"))), ZI.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function YI(II, LI, eI) {
          const AI = {
            appName: II.name
          };
          eI.email && (AI.email = eI.email), eI.phoneNumber && (AI.phoneNumber = eI.phoneNumber);
          const XI = dI(II, LI, AI);
          return XI.customData._tokenResponse = eI, XI
        }

        function rI(II) {
          if (II) try {
            const LI = new Date(Number(II));
            if (!isNaN(LI.getTime())) return LI.toUTCString()
          } catch (LI) {}
        }

        function RI(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, AI.M)(II).getIdToken(LI)
        }
        async function qI(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const eI = (0, AI.M)(II),
            XI = await eI.getIdToken(LI),
            aI = gI(XI);
          UI(aI && aI.exp && aI.auth_time && aI.iat, eI.auth, "internal-error");
          const KI = "object" === typeof aI.firebase ? aI.firebase : void 0,
            SI = null === KI || void 0 === KI ? void 0 : KI.sign_in_provider;
          return {
            claims: aI,
            token: XI,
            authTime: rI(tI(aI.auth_time)),
            issuedAtTime: rI(tI(aI.iat)),
            expirationTime: rI(tI(aI.exp)),
            signInProvider: SI || null,
            signInSecondFactor: (null === KI || void 0 === KI ? void 0 : KI.sign_in_second_factor) || null
          }
        }

        function tI(II) {
          return 1e3 * Number(II)
        }

        function gI(II) {
          const [LI, eI, XI] = II.split(".");
          if (void 0 === LI || void 0 === eI || void 0 === XI) return pI("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const II = (0, AI.q)(eI);
            return II ? JSON.parse(II) : (pI("Failed to decode base64 JWT payload"), null)
          } catch (aI) {
            return pI("Caught error parsing JWT payload as JSON", null === aI || void 0 === aI ? void 0 : aI.toString()), null
          }
        }
        async function PI(II, LI) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return LI;
          try {
            return await LI
          } catch (eI) {
            throw eI instanceof AI.j && function(II) {
              let {
                code: LI
              } = II;
              return "auth/user-disabled" === LI || "auth/user-token-expired" === LI
            }(eI) && II.auth.currentUser === II && await II.auth.signOut(), eI
          }
        }
        class bI {
          constructor(II) {
            this.user = II, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(II) {
            var LI;
            if (II) {
              const II = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), II
            } {
              this.errorBackoff = 3e4;
              const II = (null !== (LI = this.user.stsTokenManager.expirationTime) && void 0 !== LI ? LI : 0) - Date.now() - 3e5;
              return Math.max(0, II)
            }
          }
          schedule() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const LI = this.getInterval(II);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), LI)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (II) {
              return void("auth/network-request-failed" === (null === II || void 0 === II ? void 0 : II.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class kI {
          constructor(II, LI) {
            this.createdAt = II, this.lastLoginAt = LI, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = rI(this.lastLoginAt), this.creationTime = rI(this.createdAt)
          }
          _copy(II) {
            this.createdAt = II.createdAt, this.lastLoginAt = II.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function oI(II) {
          var LI;
          const eI = II.auth,
            AI = await II.getIdToken(),
            XI = await PI(II, async function(II, LI) {
              return QI(II, "POST", "/v1/accounts:lookup", LI)
            }(eI, {
              idToken: AI
            }));
          UI(null === XI || void 0 === XI ? void 0 : XI.users.length, eI, "internal-error");
          const KI = XI.users[0];
          II._notifyReloadListener(KI);
          const SI = (null === (LI = KI.providerUserInfo) || void 0 === LI ? void 0 : LI.length) ? KI.providerUserInfo.map((II => {
            var {
              providerId: LI
            } = II, eI = aI(II, ["providerId"]);
            return {
              providerId: LI,
              uid: eI.rawId || "",
              displayName: eI.displayName || null,
              email: eI.email || null,
              phoneNumber: eI.phoneNumber || null,
              photoURL: eI.photoUrl || null
            }
          })) : [];
          const fI = (GI = II.providerData, uI = SI, [...GI.filter((II => !uI.some((LI => LI.providerId === II.providerId)))), ...uI]);
          var GI, uI;
          const yI = II.isAnonymous,
            TI = !(II.email && KI.passwordHash) && !(null === fI || void 0 === fI ? void 0 : fI.length),
            HI = !!yI && TI,
            vI = {
              uid: KI.localId,
              displayName: KI.displayName || null,
              photoURL: KI.photoUrl || null,
              email: KI.email || null,
              emailVerified: KI.emailVerified || !1,
              phoneNumber: KI.phoneNumber || null,
              tenantId: KI.tenantId || null,
              providerData: fI,
              metadata: new kI(KI.createdAt, KI.lastLoginAt),
              isAnonymous: HI
            };
          Object.assign(II, vI)
        }
        async function IL(II) {
          const LI = (0, AI.M)(II);
          await oI(LI), await LI.auth._persistUserIfCurrent(LI), LI.auth._notifyListenersIfCurrent(LI)
        }
        class LL {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(II) {
            UI(II.idToken, "internal-error"), UI("undefined" !== typeof II.idToken, "internal-error"), UI("undefined" !== typeof II.refreshToken, "internal-error");
            const LI = "expiresIn" in II && "undefined" !== typeof II.expiresIn ? Number(II.expiresIn) : function(II) {
              const LI = gI(II);
              return UI(LI, "internal-error"), UI("undefined" !== typeof LI.exp, "internal-error"), UI("undefined" !== typeof LI.iat, "internal-error"), Number(LI.exp) - Number(LI.iat)
            }(II.idToken);
            this.updateTokensAndExpiration(II.idToken, II.refreshToken, LI)
          }
          async getToken(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return UI(!this.accessToken || this.refreshToken, II, "user-token-expired"), LI || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(II, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(II, LI) {
            const {
              accessToken: eI,
              refreshToken: XI,
              expiresIn: aI
            } = await async function(II, LI) {
              const eI = await iI(II, {}, (async () => {
                const eI = (0, AI.lb)({
                    grant_type: "refresh_token",
                    refresh_token: LI
                  }).slice(1),
                  {
                    tokenApiHost: XI,
                    apiKey: aI
                  } = II.config,
                  KI = EI(II, XI, "/v1/token", `key=${aI}`),
                  SI = await II._getAdditionalHeaders();
                return SI["Content-Type"] = "application/x-www-form-urlencoded", MI.fetch()(KI, {
                  method: "POST",
                  headers: SI,
                  body: eI
                })
              }));
              return {
                accessToken: eI.access_token,
                expiresIn: eI.expires_in,
                refreshToken: eI.refresh_token
              }
            }(II, LI);
            this.updateTokensAndExpiration(eI, XI, Number(aI))
          }
          updateTokensAndExpiration(II, LI, eI) {
            this.refreshToken = LI || null, this.accessToken = II || null, this.expirationTime = Date.now() + 1e3 * eI
          }
          static fromJSON(II, LI) {
            const {
              refreshToken: eI,
              accessToken: AI,
              expirationTime: XI
            } = LI, aI = new LL;
            return eI && (UI("string" === typeof eI, "internal-error", {
              appName: II
            }), aI.refreshToken = eI), AI && (UI("string" === typeof AI, "internal-error", {
              appName: II
            }), aI.accessToken = AI), XI && (UI("number" === typeof XI, "internal-error", {
              appName: II
            }), aI.expirationTime = XI), aI
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(II) {
            this.accessToken = II.accessToken, this.refreshToken = II.refreshToken, this.expirationTime = II.expirationTime
          }
          _clone() {
            return Object.assign(new LL, this.toJSON())
          }
          _performRefresh() {
            return sI("not implemented")
          }
        }

        function eL(II, LI) {
          UI("string" === typeof II || "undefined" === typeof II, "internal-error", {
            appName: LI
          })
        }
        class AL {
          constructor(II) {
            var {
              uid: LI,
              auth: eI,
              stsTokenManager: AI
            } = II, XI = aI(II, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new bI(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = LI, this.auth = eI, this.stsTokenManager = AI, this.accessToken = AI.accessToken, this.displayName = XI.displayName || null, this.email = XI.email || null, this.emailVerified = XI.emailVerified || !1, this.phoneNumber = XI.phoneNumber || null, this.photoURL = XI.photoURL || null, this.isAnonymous = XI.isAnonymous || !1, this.tenantId = XI.tenantId || null, this.providerData = XI.providerData ? [...XI.providerData] : [], this.metadata = new kI(XI.createdAt || void 0, XI.lastLoginAt || void 0)
          }
          async getIdToken(II) {
            const LI = await PI(this, this.stsTokenManager.getToken(this.auth, II));
            return UI(LI, this.auth, "internal-error"), this.accessToken !== LI && (this.accessToken = LI, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), LI
          }
          getIdTokenResult(II) {
            return qI(this, II)
          }
          reload() {
            return IL(this)
          }
          _assign(II) {
            this !== II && (UI(this.uid === II.uid, this.auth, "internal-error"), this.displayName = II.displayName, this.photoURL = II.photoURL, this.email = II.email, this.emailVerified = II.emailVerified, this.phoneNumber = II.phoneNumber, this.isAnonymous = II.isAnonymous, this.tenantId = II.tenantId, this.providerData = II.providerData.map((II => Object.assign({}, II))), this.metadata._copy(II.metadata), this.stsTokenManager._assign(II.stsTokenManager))
          }
          _clone(II) {
            const LI = new AL(Object.assign(Object.assign({}, this), {
              auth: II,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return LI.metadata._copy(this.metadata), LI
          }
          _onReload(II) {
            UI(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = II, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(II) {
            this.reloadListener ? this.reloadListener(II) : this.reloadUserInfo = II
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              eI = !1;
            II.idToken && II.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(II), eI = !0), LI && await oI(this), await this.auth._persistUserIfCurrent(this), eI && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const II = await this.getIdToken();
            return await PI(this, async function(II, LI) {
              return QI(II, "POST", "/v1/accounts:delete", LI)
            }(this.auth, {
              idToken: II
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
              providerData: this.providerData.map((II => Object.assign({}, II))),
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
          static _fromJSON(II, LI) {
            var eI, AI, XI, aI, KI, SI, fI, GI;
            const uI = null !== (eI = LI.displayName) && void 0 !== eI ? eI : void 0,
              yI = null !== (AI = LI.email) && void 0 !== AI ? AI : void 0,
              TI = null !== (XI = LI.phoneNumber) && void 0 !== XI ? XI : void 0,
              HI = null !== (aI = LI.photoURL) && void 0 !== aI ? aI : void 0,
              vI = null !== (KI = LI.tenantId) && void 0 !== KI ? KI : void 0,
              cI = null !== (SI = LI._redirectEventId) && void 0 !== SI ? SI : void 0,
              JI = null !== (fI = LI.createdAt) && void 0 !== fI ? fI : void 0,
              BI = null !== (GI = LI.lastLoginAt) && void 0 !== GI ? GI : void 0,
              {
                uid: hI,
                emailVerified: pI,
                isAnonymous: zI,
                providerData: dI,
                stsTokenManager: CI
              } = LI;
            UI(hI && CI, II, "internal-error");
            const wI = LL.fromJSON(this.name, CI);
            UI("string" === typeof hI, II, "internal-error"), eL(uI, II.name), eL(yI, II.name), UI("boolean" === typeof pI, II, "internal-error"), UI("boolean" === typeof zI, II, "internal-error"), eL(TI, II.name), eL(HI, II.name), eL(vI, II.name), eL(cI, II.name), eL(JI, II.name), eL(BI, II.name);
            const mI = new AL({
              uid: hI,
              auth: II,
              email: yI,
              emailVerified: pI,
              displayName: uI,
              isAnonymous: zI,
              photoURL: HI,
              phoneNumber: TI,
              tenantId: vI,
              stsTokenManager: wI,
              createdAt: JI,
              lastLoginAt: BI
            });
            return dI && Array.isArray(dI) && (mI.providerData = dI.map((II => Object.assign({}, II)))), cI && (mI._redirectEventId = cI), mI
          }
          static async _fromIdTokenResponse(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const AI = new LL;
            AI.updateFromServerResponse(LI);
            const XI = new AL({
              uid: LI.localId,
              auth: II,
              stsTokenManager: AI,
              isAnonymous: eI
            });
            return await oI(XI), XI
          }
        }
        const XL = new Map;

        function aL(II) {
          WI(II instanceof Function, "Expected a class definition");
          let LI = XL.get(II);
          return LI ? (WI(LI instanceof II, "Instance stored in cache mismatched with class"), LI) : (LI = new II, XL.set(II, LI), LI)
        }
        class KL {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(II, LI) {
            this.storage[II] = LI
          }
          async _get(II) {
            const LI = this.storage[II];
            return void 0 === LI ? null : LI
          }
          async _remove(II) {
            delete this.storage[II]
          }
          _addListener(II, LI) {}
          _removeListener(II, LI) {}
        }
        KL.type = "NONE";
        const SL = KL;

        function fL(II, LI, eI) {
          return `firebase:${II}:${LI}:${eI}`
        }
        class GL {
          constructor(II, LI, eI) {
            this.persistence = II, this.auth = LI, this.userKey = eI;
            const {
              config: AI,
              name: XI
            } = this.auth;
            this.fullUserKey = fL(this.userKey, AI.apiKey, XI), this.fullPersistenceKey = fL("persistence", AI.apiKey, XI), this.boundEventHandler = LI._onStorageEvent.bind(LI), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(II) {
            return this.persistence._set(this.fullUserKey, II.toJSON())
          }
          async getCurrentUser() {
            const II = await this.persistence._get(this.fullUserKey);
            return II ? AL._fromJSON(this.auth, II) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(II) {
            if (this.persistence === II) return;
            const LI = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = II, LI ? this.setCurrentUser(LI) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!LI.length) return new GL(aL(SL), II, eI);
            const AI = (await Promise.all(LI.map((async II => {
              if (await II._isAvailable()) return II
            })))).filter((II => II));
            let XI = AI[0] || aL(SL);
            const aI = fL(eI, II.config.apiKey, II.name);
            let KI = null;
            for (const GI of LI) try {
              const LI = await GI._get(aI);
              if (LI) {
                const eI = AL._fromJSON(II, LI);
                GI !== XI && (KI = eI), XI = GI;
                break
              }
            } catch (fI) {}
            const SI = AI.filter((II => II._shouldAllowMigration));
            return XI._shouldAllowMigration && SI.length ? (XI = SI[0], KI && await XI._set(aI, KI.toJSON()), await Promise.all(LI.map((async II => {
              if (II !== XI) try {
                await II._remove(aI)
              } catch (fI) {}
            }))), new GL(XI, II, eI)) : new GL(XI, II, eI)
          }
        }

        function uL(II) {
          const LI = II.toLowerCase();
          if (LI.includes("opera/") || LI.includes("opr/") || LI.includes("opios/")) return "Opera";
          if (vL(LI)) return "IEMobile";
          if (LI.includes("msie") || LI.includes("trident/")) return "IE";
          if (LI.includes("edge/")) return "Edge";
          if (yL(LI)) return "Firefox";
          if (LI.includes("silk/")) return "Silk";
          if (JL(LI)) return "Blackberry";
          if (BL(LI)) return "Webos";
          if (TL(LI)) return "Safari";
          if ((LI.includes("chrome/") || HL(LI)) && !LI.includes("edge/")) return "Chrome";
          if (cL(LI)) return "Android";
          {
            const LI = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              eI = II.match(LI);
            if (2 === (null === eI || void 0 === eI ? void 0 : eI.length)) return eI[1]
          }
          return "Other"
        }

        function yL() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AI.Q)();
          return /firefox\//i.test(II)
        }

        function TL() {
          const II = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AI.Q)()).toLowerCase();
          return II.includes("safari/") && !II.includes("chrome/") && !II.includes("crios/") && !II.includes("android")
        }

        function HL() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AI.Q)();
          return /crios\//i.test(II)
        }

        function vL() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AI.Q)();
          return /iemobile/i.test(II)
        }

        function cL() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AI.Q)();
          return /android/i.test(II)
        }

        function JL() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AI.Q)();
          return /blackberry/i.test(II)
        }

        function BL() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AI.Q)();
          return /webos/i.test(II)
        }

        function hL() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AI.Q)();
          return /iphone|ipad|ipod/i.test(II) || /macintosh/i.test(II) && /mobile/i.test(II)
        }

        function pL() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AI.Q)();
          return hL(II) || cL(II) || BL(II) || JL(II) || /windows phone/i.test(II) || vL(II)
        }

        function zL(II) {
          let LI, eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (II) {
            case "Browser":
              LI = uL((0, AI.Q)());
              break;
            case "Worker":
              LI = `${uL((0,AI.Q)())}-${II}`;
              break;
            default:
              LI = II
          }
          const aI = eI.length ? eI.join(",") : "FirebaseCore-web";
          return `${LI}/JsCore/${XI.d}/${aI}`
        }
        async function dL(II, LI) {
          return QI(II, "GET", "/v2/recaptchaConfig", jI(II, LI))
        }

        function CL(II) {
          return void 0 !== II && void 0 !== II.getResponse
        }

        function wL(II) {
          return void 0 !== II && void 0 !== II.enterprise
        }
        class mL {
          constructor(II) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === II.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = II.recaptchaKey.split("/")[3], this.emailPasswordEnabled = II.recaptchaEnforcementState.some((II => "EMAIL_PASSWORD_PROVIDER" === II.provider && "OFF" !== II.enforcementState))
          }
        }

        function UL(II) {
          return new Promise(((LI, eI) => {
            const AI = document.createElement("script");
            AI.setAttribute("src", II), AI.onload = LI, AI.onerror = II => {
                const LI = dI("internal-error");
                LI.customData = II, eI(LI)
              }, AI.type = "text/javascript", AI.charset = "UTF-8",
              function() {
                var II, LI;
                return null !== (LI = null === (II = document.getElementsByTagName("head")) || void 0 === II ? void 0 : II[0]) && void 0 !== LI ? LI : document
              }().appendChild(AI)
          }))
        }

        function sL(II) {
          return `__${II}${Math.floor(1e6*Math.random())}`
        }
        class WL {
          constructor(II) {
            this.type = "recaptcha-enterprise", this.auth = DL(II)
          }
          async verify() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function eI(LI, eI, AI) {
              const XI = window.grecaptcha;
              wL(XI) ? XI.enterprise.ready((() => {
                XI.enterprise.execute(LI, {
                  action: II
                }).then((II => {
                  eI(II)
                })).catch((() => {
                  eI("NO_RECAPTCHA")
                }))
              })) : AI(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((II, AI) => {
              (async function(II) {
                if (!LI) {
                  if (null == II.tenantId && null != II._agentRecaptchaConfig) return II._agentRecaptchaConfig.siteKey;
                  if (null != II.tenantId && void 0 !== II._tenantRecaptchaConfigs[II.tenantId]) return II._tenantRecaptchaConfigs[II.tenantId].siteKey
                }
                return new Promise((async (LI, eI) => {
                  dL(II, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((AI => {
                    if (void 0 !== AI.recaptchaKey) {
                      const eI = new mL(AI);
                      return null == II.tenantId ? II._agentRecaptchaConfig = eI : II._tenantRecaptchaConfigs[II.tenantId] = eI, LI(eI.siteKey)
                    }
                    eI(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((II => {
                    eI(II)
                  }))
                }))
              })(this.auth).then((XI => {
                if (!LI && wL(window.grecaptcha)) eI(XI, II, AI);
                else {
                  if ("undefined" === typeof window) return void AI(new Error("RecaptchaVerifier is only supported in browser"));
                  UL("https://www.google.com/recaptcha/enterprise.js?render=" + XI).then((() => {
                    eI(XI, II, AI)
                  })).catch((II => {
                    AI(II)
                  }))
                }
              })).catch((II => {
                AI(II)
              }))
            }))
          }
        }
        async function FL(II, LI, eI) {
          let AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const XI = new WL(II);
          let aI;
          try {
            aI = await XI.verify(eI)
          } catch (SI) {
            aI = await XI.verify(eI, !0)
          }
          const KI = Object.assign({}, LI);
          return AI ? Object.assign(KI, {
            captchaResp: aI
          }) : Object.assign(KI, {
            captchaResponse: aI
          }), Object.assign(KI, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(KI, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), KI
        }
        class lL {
          constructor(II) {
            this.auth = II, this.queue = []
          }
          pushCallback(II, LI) {
            const eI = LI => new Promise(((eI, AI) => {
              try {
                eI(II(LI))
              } catch (XI) {
                AI(XI)
              }
            }));
            eI.onAbort = LI, this.queue.push(eI);
            const AI = this.queue.length - 1;
            return () => {
              this.queue[AI] = () => Promise.resolve()
            }
          }
          async runMiddleware(II) {
            if (this.auth.currentUser === II) return;
            const LI = [];
            try {
              for (const eI of this.queue) await eI(II), eI.onAbort && LI.push(eI.onAbort)
            } catch (eI) {
              LI.reverse();
              for (const II of LI) try {
                II()
              } catch (AI) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === eI || void 0 === eI ? void 0 : eI.message
              })
            }
          }
        }
        class nL {
          constructor(II, LI, eI, AI) {
            this.app = II, this.heartbeatServiceProvider = LI, this.appCheckServiceProvider = eI, this.config = AI, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new OL(this), this.idTokenSubscription = new OL(this), this.beforeStateQueue = new lL(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = JI, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = II.name, this.clientVersion = AI.sdkClientVersion
          }
          _initializeWithPersistence(II, LI) {
            return LI && (this._popupRedirectResolver = aL(LI)), this._initializationPromise = this.queue((async () => {
              var eI, AI;
              if (!this._deleted && (this.persistenceManager = await GL.create(this, II), !this._deleted)) {
                if (null === (eI = this._popupRedirectResolver) || void 0 === eI ? void 0 : eI._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (XI) {}
                await this.initializeCurrentUser(LI), this.lastNotifiedUid = (null === (AI = this.currentUser) || void 0 === AI ? void 0 : AI.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const II = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || II ? this.currentUser && II && this.currentUser.uid === II.uid ? (this._currentUser._assign(II), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(II, !0) : void 0
          }
          async initializeCurrentUser(II) {
            var LI;
            const eI = await this.assertedPersistence.getCurrentUser();
            let AI = eI,
              XI = !1;
            if (II && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const eI = null === (LI = this.redirectUser) || void 0 === LI ? void 0 : LI._redirectEventId,
                aI = null === AI || void 0 === AI ? void 0 : AI._redirectEventId,
                KI = await this.tryRedirectSignIn(II);
              eI && eI !== aI || !(null === KI || void 0 === KI ? void 0 : KI.user) || (AI = KI.user, XI = !0)
            }
            if (!AI) return this.directlySetCurrentUser(null);
            if (!AI._redirectEventId) {
              if (XI) try {
                await this.beforeStateQueue.runMiddleware(AI)
              } catch (aI) {
                AI = eI, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(aI)))
              }
              return AI ? this.reloadAndSetCurrentUserOrClear(AI) : this.directlySetCurrentUser(null)
            }
            return UI(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === AI._redirectEventId ? this.directlySetCurrentUser(AI) : this.reloadAndSetCurrentUserOrClear(AI)
          }
          async tryRedirectSignIn(II) {
            let LI = null;
            try {
              LI = await this._popupRedirectResolver._completeRedirectFn(this, II, !0)
            } catch (eI) {
              await this._setRedirectUser(null)
            }
            return LI
          }
          async reloadAndSetCurrentUserOrClear(II) {
            try {
              await oI(II)
            } catch (LI) {
              if ("auth/network-request-failed" !== (null === LI || void 0 === LI ? void 0 : LI.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(II)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const II = navigator;
              return II.languages && II.languages[0] || II.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(II) {
            const LI = II ? (0, AI.M)(II) : null;
            return LI && UI(LI.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(LI && LI._clone(this))
          }
          async _updateCurrentUser(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return II && UI(this.tenantId === II.tenantId, this, "tenant-id-mismatch"), LI || await this.beforeStateQueue.runMiddleware(II), this.queue((async () => {
              await this.directlySetCurrentUser(II), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(II) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(aL(II))
            }))
          }
          async initializeRecaptchaConfig() {
            const II = await dL(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              LI = new mL(II);
            if (null == this.tenantId ? this._agentRecaptchaConfig = LI : this._tenantRecaptchaConfigs[this.tenantId] = LI, LI.emailPasswordEnabled) {
              new WL(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(II) {
            this._errorFactory = new AI.g("auth", "Firebase", II())
          }
          onAuthStateChanged(II, LI, eI) {
            return this.registerStateListener(this.authStateSubscription, II, LI, eI)
          }
          beforeAuthStateChanged(II, LI) {
            return this.beforeStateQueue.pushCallback(II, LI)
          }
          onIdTokenChanged(II, LI, eI) {
            return this.registerStateListener(this.idTokenSubscription, II, LI, eI)
          }
          toJSON() {
            var II;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (II = this._currentUser) || void 0 === II ? void 0 : II.toJSON()
            }
          }
          async _setRedirectUser(II, LI) {
            const eI = await this.getOrInitRedirectPersistenceManager(LI);
            return null === II ? eI.removeCurrentUser() : eI.setCurrentUser(II)
          }
          async getOrInitRedirectPersistenceManager(II) {
            if (!this.redirectPersistenceManager) {
              const LI = II && aL(II) || this._popupRedirectResolver;
              UI(LI, this, "argument-error"), this.redirectPersistenceManager = await GL.create(this, [aL(LI._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(II) {
            var LI, eI;
            return this._isInitialized && await this.queue((async () => {})), (null === (LI = this._currentUser) || void 0 === LI ? void 0 : LI._redirectEventId) === II ? this._currentUser : (null === (eI = this.redirectUser) || void 0 === eI ? void 0 : eI._redirectEventId) === II ? this.redirectUser : null
          }
          async _persistUserIfCurrent(II) {
            if (II === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(II)))
          }
          _notifyListenersIfCurrent(II) {
            II === this.currentUser && this.notifyAuthListeners()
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
            var II, LI;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const eI = null !== (LI = null === (II = this.currentUser) || void 0 === II ? void 0 : II.uid) && void 0 !== LI ? LI : null;
            this.lastNotifiedUid !== eI && (this.lastNotifiedUid = eI, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(II, LI, eI, AI) {
            if (this._deleted) return () => {};
            const XI = "function" === typeof LI ? LI : LI.next.bind(LI),
              aI = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return UI(aI, this, "internal-error"), aI.then((() => XI(this.currentUser))), "function" === typeof LI ? II.addObserver(LI, eI, AI) : II.addObserver(LI)
          }
          async directlySetCurrentUser(II) {
            this.currentUser && this.currentUser !== II && this._currentUser._stopProactiveRefresh(), II && this.isProactiveRefreshEnabled && II._startProactiveRefresh(), this.currentUser = II, II ? await this.assertedPersistence.setCurrentUser(II) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(II) {
            return this.operations = this.operations.then(II, II), this.operations
          }
          get assertedPersistence() {
            return UI(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(II) {
            II && !this.frameworks.includes(II) && (this.frameworks.push(II), this.frameworks.sort(), this.clientVersion = zL(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var II;
            const LI = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (LI["X-Firebase-gmpid"] = this.app.options.appId);
            const eI = await (null === (II = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === II ? void 0 : II.getHeartbeatsHeader());
            eI && (LI["X-Firebase-Client"] = eI);
            const AI = await this._getAppCheckToken();
            return AI && (LI["X-Firebase-AppCheck"] = AI), LI
          }
          async _getAppCheckToken() {
            var II;
            const LI = await (null === (II = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === II ? void 0 : II.getToken());
            return (null === LI || void 0 === LI ? void 0 : LI.error) && function(II) {
              if (hI.logLevel <= KI.c.WARN) {
                for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
                hI.warn(`Auth (${XI.d}): ${II}`, ...eI)
              }
            }(`Error while retrieving App Check token: ${LI.error}`), null === LI || void 0 === LI ? void 0 : LI.token
          }
        }

        function DL(II) {
          return (0, AI.M)(II)
        }
        class OL {
          constructor(II) {
            this.auth = II, this.observer = null, this.addObserver = (0, AI.v)((II => this.observer = II))
          }
          get next() {
            return UI(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function ML(II, LI) {
          const eI = (0, XI.r)(II, "auth");
          if (eI.isInitialized()) {
            const II = eI.getImmediate(),
              XI = eI.getOptions();
            if ((0, AI.w)(XI, null !== LI && void 0 !== LI ? LI : {})) return II;
            zI(II, "already-initialized")
          }
          return eI.initialize({
            options: LI
          })
        }

        function NL(II, LI, eI) {
          const AI = DL(II);
          UI(AI._canInitEmulator, AI, "emulator-config-failed"), UI(/^https?:\/\//.test(LI), AI, "invalid-emulator-scheme");
          const XI = !!(null === eI || void 0 === eI ? void 0 : eI.disableWarnings),
            aI = ZL(LI),
            {
              host: KI,
              port: SI
            } = function(II) {
              const LI = ZL(II),
                eI = /(\/\/)?([^?#/]+)/.exec(II.substr(LI.length));
              if (!eI) return {
                host: "",
                port: null
              };
              const AI = eI[2].split("@").pop() || "",
                XI = /^(\[[^\]]+\])(:|$)/.exec(AI);
              if (XI) {
                const II = XI[1];
                return {
                  host: II,
                  port: jL(AI.substr(II.length + 1))
                }
              } {
                const [II, LI] = AI.split(":");
                return {
                  host: II,
                  port: jL(LI)
                }
              }
            }(LI),
            fI = null === SI ? "" : `:${SI}`;
          AI.config.emulator = {
            url: `${aI}//${KI}${fI}/`
          }, AI.settings.appVerificationDisabledForTesting = !0, AI.emulatorConfig = Object.freeze({
            host: KI,
            port: SI,
            protocol: aI.replace(":", ""),
            options: Object.freeze({
              disableWarnings: XI
            })
          }), XI || function() {
            function II() {
              const II = document.createElement("p"),
                LI = II.style;
              II.innerText = "Running in emulator mode. Do not use with production credentials.", LI.position = "fixed", LI.width = "100%", LI.backgroundColor = "#ffffff", LI.border = ".1em solid #000000", LI.color = "#b50000", LI.bottom = "0px", LI.left = "0px", LI.margin = "0px", LI.zIndex = "10000", LI.textAlign = "center", II.classList.add("firebase-emulator-warning"), document.body.appendChild(II)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", II) : II())
          }()
        }

        function ZL(II) {
          const LI = II.indexOf(":");
          return LI < 0 ? "" : II.substr(0, LI + 1)
        }

        function jL(II) {
          if (!II) return null;
          const LI = Number(II);
          return isNaN(LI) ? null : LI
        }
        class QL {
          constructor(II, LI) {
            this.providerId = II, this.signInMethod = LI
          }
          toJSON() {
            return sI("not implemented")
          }
          _getIdTokenResponse(II) {
            return sI("not implemented")
          }
          _linkToIdToken(II, LI) {
            return sI("not implemented")
          }
          _getReauthenticationResolver(II) {
            return sI("not implemented")
          }
        }
        async function iL(II, LI) {
          return QI(II, "POST", "/v1/accounts:resetPassword", jI(II, LI))
        }
        async function VL(II, LI) {
          return QI(II, "POST", "/v1/accounts:update", LI)
        }
        async function EL(II, LI) {
          return VI(II, "POST", "/v1/accounts:signInWithPassword", jI(II, LI))
        }
        async function xL(II, LI) {
          return QI(II, "POST", "/v1/accounts:sendOobCode", jI(II, LI))
        }
        async function YL(II, LI) {
          return xL(II, LI)
        }
        async function rL(II, LI) {
          return xL(II, LI)
        }
        class RL extends QL {
          constructor(II, LI, eI) {
            let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", eI), this._email = II, this._password = LI, this._tenantId = AI
          }
          static _fromEmailAndPassword(II, LI) {
            return new RL(II, LI, "password")
          }
          static _fromEmailAndCode(II, LI) {
            return new RL(II, LI, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(II) {
            const LI = "string" === typeof II ? JSON.parse(II) : II;
            if ((null === LI || void 0 === LI ? void 0 : LI.email) && (null === LI || void 0 === LI ? void 0 : LI.password)) {
              if ("password" === LI.signInMethod) return this._fromEmailAndPassword(LI.email, LI.password);
              if ("emailLink" === LI.signInMethod) return this._fromEmailAndCode(LI.email, LI.password, LI.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(II) {
            var LI;
            switch (this.signInMethod) {
              case "password":
                const eI = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (LI = II._getRecaptchaConfig()) || void 0 === LI ? void 0 : LI.emailPasswordEnabled) {
                  const LI = await FL(II, eI, "signInWithPassword");
                  return EL(II, LI)
                }
                return EL(II, eI).catch((async LI => {
                  if ("auth/missing-recaptcha-token" === LI.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const LI = await FL(II, eI, "signInWithPassword");
                    return EL(II, LI)
                  }
                  return Promise.reject(LI)
                }));
              case "emailLink":
                return async function(II, LI) {
                  return VI(II, "POST", "/v1/accounts:signInWithEmailLink", jI(II, LI))
                }(II, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                zI(II, "internal-error")
            }
          }
          async _linkToIdToken(II, LI) {
            switch (this.signInMethod) {
              case "password":
                return VL(II, {
                  idToken: LI,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(II, LI) {
                  return VI(II, "POST", "/v1/accounts:signInWithEmailLink", jI(II, LI))
                }(II, {
                  idToken: LI,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                zI(II, "internal-error")
            }
          }
          _getReauthenticationResolver(II) {
            return this._getIdTokenResponse(II)
          }
        }
        async function qL(II, LI) {
          return VI(II, "POST", "/v1/accounts:signInWithIdp", jI(II, LI))
        }
        class tL extends QL {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(II) {
            const LI = new tL(II.providerId, II.signInMethod);
            return II.idToken || II.accessToken ? (II.idToken && (LI.idToken = II.idToken), II.accessToken && (LI.accessToken = II.accessToken), II.nonce && !II.pendingToken && (LI.nonce = II.nonce), II.pendingToken && (LI.pendingToken = II.pendingToken)) : II.oauthToken && II.oauthTokenSecret ? (LI.accessToken = II.oauthToken, LI.secret = II.oauthTokenSecret) : zI("argument-error"), LI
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
          static fromJSON(II) {
            const LI = "string" === typeof II ? JSON.parse(II) : II,
              {
                providerId: eI,
                signInMethod: AI
              } = LI,
              XI = aI(LI, ["providerId", "signInMethod"]);
            if (!eI || !AI) return null;
            const KI = new tL(eI, AI);
            return KI.idToken = XI.idToken || void 0, KI.accessToken = XI.accessToken || void 0, KI.secret = XI.secret, KI.nonce = XI.nonce, KI.pendingToken = XI.pendingToken || null, KI
          }
          _getIdTokenResponse(II) {
            return qL(II, this.buildRequest())
          }
          _linkToIdToken(II, LI) {
            const eI = this.buildRequest();
            return eI.idToken = LI, qL(II, eI)
          }
          _getReauthenticationResolver(II) {
            const LI = this.buildRequest();
            return LI.autoCreate = !1, qL(II, LI)
          }
          buildRequest() {
            const II = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) II.pendingToken = this.pendingToken;
            else {
              const LI = {};
              this.idToken && (LI.id_token = this.idToken), this.accessToken && (LI.access_token = this.accessToken), this.secret && (LI.oauth_token_secret = this.secret), LI.providerId = this.providerId, this.nonce && !this.pendingToken && (LI.nonce = this.nonce), II.postBody = (0, AI.lb)(LI)
            }
            return II
          }
        }
        const gL = {
          USER_NOT_FOUND: "user-not-found"
        };
        class PL extends QL {
          constructor(II) {
            super("phone", "phone"), this.params = II
          }
          static _fromVerification(II, LI) {
            return new PL({
              verificationId: II,
              verificationCode: LI
            })
          }
          static _fromTokenResponse(II, LI) {
            return new PL({
              phoneNumber: II,
              temporaryProof: LI
            })
          }
          _getIdTokenResponse(II) {
            return async function(II, LI) {
              return VI(II, "POST", "/v1/accounts:signInWithPhoneNumber", jI(II, LI))
            }(II, this._makeVerificationRequest())
          }
          _linkToIdToken(II, LI) {
            return async function(II, LI) {
              const eI = await VI(II, "POST", "/v1/accounts:signInWithPhoneNumber", jI(II, LI));
              if (eI.temporaryProof) throw YI(II, "account-exists-with-different-credential", eI);
              return eI
            }(II, Object.assign({
              idToken: LI
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(II) {
            return async function(II, LI) {
              return VI(II, "POST", "/v1/accounts:signInWithPhoneNumber", jI(II, Object.assign(Object.assign({}, LI), {
                operation: "REAUTH"
              })), gL)
            }(II, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: II,
              phoneNumber: LI,
              verificationId: eI,
              verificationCode: AI
            } = this.params;
            return II && LI ? {
              temporaryProof: II,
              phoneNumber: LI
            } : {
              sessionInfo: eI,
              code: AI
            }
          }
          toJSON() {
            const II = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (II.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (II.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (II.verificationCode = this.params.verificationCode), this.params.verificationId && (II.verificationId = this.params.verificationId), II
          }
          static fromJSON(II) {
            "string" === typeof II && (II = JSON.parse(II));
            const {
              verificationId: LI,
              verificationCode: eI,
              phoneNumber: AI,
              temporaryProof: XI
            } = II;
            return eI || LI || AI || XI ? new PL({
              verificationId: LI,
              verificationCode: eI,
              phoneNumber: AI,
              temporaryProof: XI
            }) : null
          }
        }
        class bL {
          constructor(II) {
            var LI, eI, XI, aI, KI, SI;
            const fI = (0, AI.hb)((0, AI.A)(II)),
              GI = null !== (LI = fI.apiKey) && void 0 !== LI ? LI : null,
              uI = null !== (eI = fI.oobCode) && void 0 !== eI ? eI : null,
              yI = function(II) {
                switch (II) {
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
              }(null !== (XI = fI.mode) && void 0 !== XI ? XI : null);
            UI(GI && uI && yI, "argument-error"), this.apiKey = GI, this.operation = yI, this.code = uI, this.continueUrl = null !== (aI = fI.continueUrl) && void 0 !== aI ? aI : null, this.languageCode = null !== (KI = fI.languageCode) && void 0 !== KI ? KI : null, this.tenantId = null !== (SI = fI.tenantId) && void 0 !== SI ? SI : null
          }
          static parseLink(II) {
            const LI = function(II) {
              const LI = (0, AI.hb)((0, AI.A)(II)).link,
                eI = LI ? (0, AI.hb)((0, AI.A)(LI)).deep_link_id : null,
                XI = (0, AI.hb)((0, AI.A)(II)).deep_link_id;
              return (XI ? (0, AI.hb)((0, AI.A)(XI)).link : null) || XI || eI || LI || II
            }(II);
            try {
              return new bL(LI)
            } catch (eI) {
              return null
            }
          }
        }

        function kL(II) {
          return bL.parseLink(II)
        }
        class oL {
          constructor() {
            this.providerId = oL.PROVIDER_ID
          }
          static credential(II, LI) {
            return RL._fromEmailAndPassword(II, LI)
          }
          static credentialWithLink(II, LI) {
            const eI = bL.parseLink(LI);
            return UI(eI, "argument-error"), RL._fromEmailAndCode(II, eI.code, eI.tenantId)
          }
        }
        oL.PROVIDER_ID = "password", oL.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", oL.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class Ie {
          constructor(II) {
            this.providerId = II, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(II) {
            this.defaultLanguageCode = II
          }
          setCustomParameters(II) {
            return this.customParameters = II, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class Le extends Ie {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(II) {
            return this.scopes.includes(II) || this.scopes.push(II), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class ee extends Le {
          static credentialFromJSON(II) {
            const LI = "string" === typeof II ? JSON.parse(II) : II;
            return UI("providerId" in LI && "signInMethod" in LI, "argument-error"), tL._fromParams(LI)
          }
          credential(II) {
            return this._credential(Object.assign(Object.assign({}, II), {
              nonce: II.rawNonce
            }))
          }
          _credential(II) {
            return UI(II.idToken || II.accessToken, "argument-error"), tL._fromParams(Object.assign(Object.assign({}, II), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(II) {
            return ee.oauthCredentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return ee.oauthCredentialFromTaggedObject(II.customData || {})
          }
          static oauthCredentialFromTaggedObject(II) {
            let {
              _tokenResponse: LI
            } = II;
            if (!LI) return null;
            const {
              oauthIdToken: eI,
              oauthAccessToken: AI,
              oauthTokenSecret: XI,
              pendingToken: aI,
              nonce: KI,
              providerId: SI
            } = LI;
            if (!AI && !XI && !eI && !aI) return null;
            if (!SI) return null;
            try {
              return new ee(SI)._credential({
                idToken: eI,
                accessToken: AI,
                nonce: KI,
                pendingToken: aI
              })
            } catch (fI) {
              return null
            }
          }
        }
        class Ae extends Le {
          constructor() {
            super("facebook.com")
          }
          static credential(II) {
            return tL._fromParams({
              providerId: Ae.PROVIDER_ID,
              signInMethod: Ae.FACEBOOK_SIGN_IN_METHOD,
              accessToken: II
            })
          }
          static credentialFromResult(II) {
            return Ae.credentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return Ae.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: LI
            } = II;
            if (!LI || !("oauthAccessToken" in LI)) return null;
            if (!LI.oauthAccessToken) return null;
            try {
              return Ae.credential(LI.oauthAccessToken)
            } catch (eI) {
              return null
            }
          }
        }
        Ae.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Ae.PROVIDER_ID = "facebook.com";
        class Xe extends Le {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(II, LI) {
            return tL._fromParams({
              providerId: Xe.PROVIDER_ID,
              signInMethod: Xe.GOOGLE_SIGN_IN_METHOD,
              idToken: II,
              accessToken: LI
            })
          }
          static credentialFromResult(II) {
            return Xe.credentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return Xe.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: LI
            } = II;
            if (!LI) return null;
            const {
              oauthIdToken: eI,
              oauthAccessToken: AI
            } = LI;
            if (!eI && !AI) return null;
            try {
              return Xe.credential(eI, AI)
            } catch (XI) {
              return null
            }
          }
        }
        Xe.GOOGLE_SIGN_IN_METHOD = "google.com", Xe.PROVIDER_ID = "google.com";
        class ae extends Le {
          constructor() {
            super("github.com")
          }
          static credential(II) {
            return tL._fromParams({
              providerId: ae.PROVIDER_ID,
              signInMethod: ae.GITHUB_SIGN_IN_METHOD,
              accessToken: II
            })
          }
          static credentialFromResult(II) {
            return ae.credentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return ae.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: LI
            } = II;
            if (!LI || !("oauthAccessToken" in LI)) return null;
            if (!LI.oauthAccessToken) return null;
            try {
              return ae.credential(LI.oauthAccessToken)
            } catch (eI) {
              return null
            }
          }
        }
        ae.GITHUB_SIGN_IN_METHOD = "github.com", ae.PROVIDER_ID = "github.com";
        class Ke extends QL {
          constructor(II, LI) {
            super(II, II), this.pendingToken = LI
          }
          _getIdTokenResponse(II) {
            return qL(II, this.buildRequest())
          }
          _linkToIdToken(II, LI) {
            const eI = this.buildRequest();
            return eI.idToken = LI, qL(II, eI)
          }
          _getReauthenticationResolver(II) {
            const LI = this.buildRequest();
            return LI.autoCreate = !1, qL(II, LI)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(II) {
            const LI = "string" === typeof II ? JSON.parse(II) : II,
              {
                providerId: eI,
                signInMethod: AI,
                pendingToken: XI
              } = LI;
            return eI && AI && XI && eI === AI ? new Ke(eI, XI) : null
          }
          static _create(II, LI) {
            return new Ke(II, LI)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class Se extends Ie {
          constructor(II) {
            UI(II.startsWith("saml."), "argument-error"), super(II)
          }
          static credentialFromResult(II) {
            return Se.samlCredentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return Se.samlCredentialFromTaggedObject(II.customData || {})
          }
          static credentialFromJSON(II) {
            const LI = Ke.fromJSON(II);
            return UI(LI, "argument-error"), LI
          }
          static samlCredentialFromTaggedObject(II) {
            let {
              _tokenResponse: LI
            } = II;
            if (!LI) return null;
            const {
              pendingToken: eI,
              providerId: AI
            } = LI;
            if (!eI || !AI) return null;
            try {
              return Ke._create(AI, eI)
            } catch (XI) {
              return null
            }
          }
        }
        class fe extends Le {
          constructor() {
            super("twitter.com")
          }
          static credential(II, LI) {
            return tL._fromParams({
              providerId: fe.PROVIDER_ID,
              signInMethod: fe.TWITTER_SIGN_IN_METHOD,
              oauthToken: II,
              oauthTokenSecret: LI
            })
          }
          static credentialFromResult(II) {
            return fe.credentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return fe.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: LI
            } = II;
            if (!LI) return null;
            const {
              oauthAccessToken: eI,
              oauthTokenSecret: AI
            } = LI;
            if (!eI || !AI) return null;
            try {
              return fe.credential(eI, AI)
            } catch (XI) {
              return null
            }
          }
        }
        async function Ge(II, LI) {
          return VI(II, "POST", "/v1/accounts:signUp", jI(II, LI))
        }
        fe.TWITTER_SIGN_IN_METHOD = "twitter.com", fe.PROVIDER_ID = "twitter.com";
        class ue {
          constructor(II) {
            this.user = II.user, this.providerId = II.providerId, this._tokenResponse = II._tokenResponse, this.operationType = II.operationType
          }
          static async _fromIdTokenResponse(II, LI, eI) {
            let AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const XI = await AL._fromIdTokenResponse(II, eI, AI),
              aI = ye(eI);
            return new ue({
              user: XI,
              providerId: aI,
              _tokenResponse: eI,
              operationType: LI
            })
          }
          static async _forOperation(II, LI, eI) {
            await II._updateTokensIfNecessary(eI, !0);
            const AI = ye(eI);
            return new ue({
              user: II,
              providerId: AI,
              _tokenResponse: eI,
              operationType: LI
            })
          }
        }

        function ye(II) {
          return II.providerId ? II.providerId : "phoneNumber" in II ? "phone" : null
        }
        async function Te(II) {
          var LI;
          const eI = DL(II);
          if (await eI._initializationPromise, null === (LI = eI.currentUser) || void 0 === LI ? void 0 : LI.isAnonymous) return new ue({
            user: eI.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const AI = await Ge(eI, {
              returnSecureToken: !0
            }),
            XI = await ue._fromIdTokenResponse(eI, "signIn", AI, !0);
          return await eI._updateCurrentUser(XI.user), XI
        }
        class He extends AI.j {
          constructor(II, LI, eI, AI) {
            var XI;
            super(LI.code, LI.message), this.operationType = eI, this.user = AI, Object.setPrototypeOf(this, He.prototype), this.customData = {
              appName: II.name,
              tenantId: null !== (XI = II.tenantId) && void 0 !== XI ? XI : void 0,
              _serverResponse: LI.customData._serverResponse,
              operationType: eI
            }
          }
          static _fromErrorAndOperation(II, LI, eI, AI) {
            return new He(II, LI, eI, AI)
          }
        }

        function ve(II, LI, eI, AI) {
          return ("reauthenticate" === LI ? eI._getReauthenticationResolver(II) : eI._getIdTokenResponse(II)).catch((eI => {
            if ("auth/multi-factor-auth-required" === eI.code) throw He._fromErrorAndOperation(II, eI, LI, AI);
            throw eI
          }))
        }

        function ce(II) {
          return new Set(II.map((II => {
            let {
              providerId: LI
            } = II;
            return LI
          })).filter((II => !!II)))
        }
        async function Je(II, LI) {
          const eI = (0, AI.M)(II);
          await he(!0, eI, LI);
          const {
            providerUserInfo: XI
          } = await async function(II, LI) {
            return QI(II, "POST", "/v1/accounts:update", LI)
          }(eI.auth, {
            idToken: await eI.getIdToken(),
            deleteProvider: [LI]
          }), aI = ce(XI || []);
          return eI.providerData = eI.providerData.filter((II => aI.has(II.providerId))), aI.has("phone") || (eI.phoneNumber = null), await eI.auth._persistUserIfCurrent(eI), eI
        }
        async function Be(II, LI) {
          let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const AI = await PI(II, LI._linkToIdToken(II.auth, await II.getIdToken()), eI);
          return ue._forOperation(II, "link", AI)
        }
        async function he(II, LI, eI) {
          await oI(LI);
          const AI = !1 === II ? "provider-already-linked" : "no-such-provider";
          UI(ce(LI.providerData).has(eI) === II, LI.auth, AI)
        }
        async function pe(II, LI) {
          let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: AI
          } = II, XI = "reauthenticate";
          try {
            const aI = await PI(II, ve(AI, XI, LI, II), eI);
            UI(aI.idToken, AI, "internal-error");
            const KI = gI(aI.idToken);
            UI(KI, AI, "internal-error");
            const {
              sub: SI
            } = KI;
            return UI(II.uid === SI, AI, "user-mismatch"), ue._forOperation(II, XI, aI)
          } catch (aI) {
            throw "auth/user-not-found" === (null === aI || void 0 === aI ? void 0 : aI.code) && zI(AI, "user-mismatch"), aI
          }
        }
        async function ze(II, LI) {
          let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const AI = "signIn",
            XI = await ve(II, AI, LI),
            aI = await ue._fromIdTokenResponse(II, AI, XI);
          return eI || await II._updateCurrentUser(aI.user), aI
        }
        async function de(II, LI) {
          return ze(DL(II), LI)
        }
        async function Ce(II, LI) {
          const eI = (0, AI.M)(II);
          return await he(!1, eI, LI.providerId), Be(eI, LI)
        }
        async function we(II, LI) {
          return pe((0, AI.M)(II), LI)
        }
        async function me(II, LI) {
          const eI = DL(II),
            AI = await async function(II, LI) {
              return VI(II, "POST", "/v1/accounts:signInWithCustomToken", jI(II, LI))
            }(eI, {
              token: LI,
              returnSecureToken: !0
            }), XI = await ue._fromIdTokenResponse(eI, "signIn", AI);
          return await eI._updateCurrentUser(XI.user), XI
        }
        class Ue {
          constructor(II, LI) {
            this.factorId = II, this.uid = LI.mfaEnrollmentId, this.enrollmentTime = new Date(LI.enrolledAt).toUTCString(), this.displayName = LI.displayName
          }
          static _fromServerResponse(II, LI) {
            return "phoneInfo" in LI ? se._fromServerResponse(II, LI) : "totpInfo" in LI ? We._fromServerResponse(II, LI) : zI(II, "internal-error")
          }
        }
        class se extends Ue {
          constructor(II) {
            super("phone", II), this.phoneNumber = II.phoneInfo
          }
          static _fromServerResponse(II, LI) {
            return new se(LI)
          }
        }
        class We extends Ue {
          constructor(II) {
            super("totp", II)
          }
          static _fromServerResponse(II, LI) {
            return new We(LI)
          }
        }

        function Fe(II, LI, eI) {
          var AI;
          UI((null === (AI = eI.url) || void 0 === AI ? void 0 : AI.length) > 0, II, "invalid-continue-uri"), UI("undefined" === typeof eI.dynamicLinkDomain || eI.dynamicLinkDomain.length > 0, II, "invalid-dynamic-link-domain"), LI.continueUrl = eI.url, LI.dynamicLinkDomain = eI.dynamicLinkDomain, LI.canHandleCodeInApp = eI.handleCodeInApp, eI.iOS && (UI(eI.iOS.bundleId.length > 0, II, "missing-ios-bundle-id"), LI.iOSBundleId = eI.iOS.bundleId), eI.android && (UI(eI.android.packageName.length > 0, II, "missing-android-pkg-name"), LI.androidInstallApp = eI.android.installApp, LI.androidMinimumVersionCode = eI.android.minimumVersion, LI.androidPackageName = eI.android.packageName)
        }
        async function le(II, LI, eI) {
          var AI;
          const XI = DL(II),
            aI = {
              requestType: "PASSWORD_RESET",
              email: LI,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (AI = XI._getRecaptchaConfig()) || void 0 === AI ? void 0 : AI.emailPasswordEnabled) {
            const II = await FL(XI, aI, "getOobCode", !0);
            eI && Fe(XI, II, eI), await YL(XI, II)
          } else eI && Fe(XI, aI, eI), await YL(XI, aI).catch((async II => {
            if ("auth/missing-recaptcha-token" !== II.code) return Promise.reject(II);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const II = await FL(XI, aI, "getOobCode", !0);
              eI && Fe(XI, II, eI), await YL(XI, II)
            }
          }))
        }
        async function ne(II, LI, eI) {
          await iL((0, AI.M)(II), {
            oobCode: LI,
            newPassword: eI
          })
        }
        async function De(II, LI) {
          await async function(II, LI) {
            return QI(II, "POST", "/v1/accounts:update", jI(II, LI))
          }((0, AI.M)(II), {
            oobCode: LI
          })
        }
        async function Oe(II, LI) {
          const eI = (0, AI.M)(II),
            XI = await iL(eI, {
              oobCode: LI
            }),
            aI = XI.requestType;
          switch (UI(aI, eI, "internal-error"), aI) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              UI(XI.newEmail, eI, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              UI(XI.mfaInfo, eI, "internal-error");
            default:
              UI(XI.email, eI, "internal-error")
          }
          let KI = null;
          return XI.mfaInfo && (KI = Ue._fromServerResponse(DL(eI), XI.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === XI.requestType ? XI.newEmail : XI.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === XI.requestType ? XI.email : XI.newEmail) || null,
              multiFactorInfo: KI
            },
            operation: aI
          }
        }
        async function Me(II, LI) {
          const {
            data: eI
          } = await Oe((0, AI.M)(II), LI);
          return eI.email
        }
        async function Ne(II, LI, eI) {
          var AI;
          const XI = DL(II),
            aI = {
              returnSecureToken: !0,
              email: LI,
              password: eI,
              clientType: "CLIENT_TYPE_WEB"
            };
          let KI;
          if (null === (AI = XI._getRecaptchaConfig()) || void 0 === AI ? void 0 : AI.emailPasswordEnabled) {
            const II = await FL(XI, aI, "signUpPassword");
            KI = Ge(XI, II)
          } else KI = Ge(XI, aI).catch((async II => {
            if ("auth/missing-recaptcha-token" === II.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const II = await FL(XI, aI, "signUpPassword");
              return Ge(XI, II)
            }
            return Promise.reject(II)
          }));
          const SI = await KI.catch((II => Promise.reject(II))),
            fI = await ue._fromIdTokenResponse(XI, "signIn", SI);
          return await XI._updateCurrentUser(fI.user), fI
        }

        function Ze(II, LI, eI) {
          return de((0, AI.M)(II), oL.credential(LI, eI))
        }
        async function je(II, LI, eI) {
          var AI;
          const XI = DL(II),
            aI = {
              requestType: "EMAIL_SIGNIN",
              email: LI,
              clientType: "CLIENT_TYPE_WEB"
            };

          function KI(II, LI) {
            UI(LI.handleCodeInApp, XI, "argument-error"), LI && Fe(XI, II, LI)
          }
          if (null === (AI = XI._getRecaptchaConfig()) || void 0 === AI ? void 0 : AI.emailPasswordEnabled) {
            const II = await FL(XI, aI, "getOobCode", !0);
            KI(II, eI), await rL(XI, II)
          } else KI(aI, eI), await rL(XI, aI).catch((async II => {
            if ("auth/missing-recaptcha-token" !== II.code) return Promise.reject(II);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const II = await FL(XI, aI, "getOobCode", !0);
              KI(II, eI), await rL(XI, II)
            }
          }))
        }

        function Qe(II, LI) {
          const eI = bL.parseLink(LI);
          return "EMAIL_SIGNIN" === (null === eI || void 0 === eI ? void 0 : eI.operation)
        }
        async function ie(II, LI, eI) {
          const XI = (0, AI.M)(II),
            aI = oL.credentialWithLink(LI, eI || FI());
          return UI(aI._tenantId === (XI.tenantId || null), XI, "tenant-id-mismatch"), de(XI, aI)
        }
        async function Ve(II, LI) {
          const eI = {
              identifier: LI,
              continueUri: lI() ? FI() : "http://localhost"
            },
            {
              signinMethods: XI
            } = await async function(II, LI) {
              return QI(II, "POST", "/v1/accounts:createAuthUri", jI(II, LI))
            }((0, AI.M)(II), eI);
          return XI || []
        }
        async function Ee(II, LI) {
          const eI = (0, AI.M)(II),
            XI = {
              requestType: "VERIFY_EMAIL",
              idToken: await II.getIdToken()
            };
          LI && Fe(eI.auth, XI, LI);
          const {
            email: aI
          } = await async function(II, LI) {
            return xL(II, LI)
          }(eI.auth, XI);
          aI !== II.email && await II.reload()
        }
        async function xe(II, LI, eI) {
          const XI = (0, AI.M)(II),
            aI = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await II.getIdToken(),
              newEmail: LI
            };
          eI && Fe(XI.auth, aI, eI);
          const {
            email: KI
          } = await async function(II, LI) {
            return xL(II, LI)
          }(XI.auth, aI);
          KI !== II.email && await II.reload()
        }
        async function Ye(II, LI) {
          let {
            displayName: eI,
            photoURL: XI
          } = LI;
          if (void 0 === eI && void 0 === XI) return;
          const aI = (0, AI.M)(II),
            KI = {
              idToken: await aI.getIdToken(),
              displayName: eI,
              photoUrl: XI,
              returnSecureToken: !0
            },
            SI = await PI(aI, async function(II, LI) {
              return QI(II, "POST", "/v1/accounts:update", LI)
            }(aI.auth, KI));
          aI.displayName = SI.displayName || null, aI.photoURL = SI.photoUrl || null;
          const fI = aI.providerData.find((II => {
            let {
              providerId: LI
            } = II;
            return "password" === LI
          }));
          fI && (fI.displayName = aI.displayName, fI.photoURL = aI.photoURL), await aI._updateTokensIfNecessary(SI)
        }

        function re(II, LI) {
          return qe((0, AI.M)(II), LI, null)
        }

        function Re(II, LI) {
          return qe((0, AI.M)(II), null, LI)
        }
        async function qe(II, LI, eI) {
          const {
            auth: AI
          } = II, XI = {
            idToken: await II.getIdToken(),
            returnSecureToken: !0
          };
          LI && (XI.email = LI), eI && (XI.password = eI);
          const aI = await PI(II, VL(AI, XI));
          await II._updateTokensIfNecessary(aI, !0)
        }
        class te {
          constructor(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = II, this.providerId = LI, this.profile = eI
          }
        }
        class ge extends te {
          constructor(II, LI, eI, AI) {
            super(II, LI, eI), this.username = AI
          }
        }
        class Pe extends te {
          constructor(II, LI) {
            super(II, "facebook.com", LI)
          }
        }
        class be extends ge {
          constructor(II, LI) {
            super(II, "github.com", LI, "string" === typeof(null === LI || void 0 === LI ? void 0 : LI.login) ? null === LI || void 0 === LI ? void 0 : LI.login : null)
          }
        }
        class ke extends te {
          constructor(II, LI) {
            super(II, "google.com", LI)
          }
        }
        class oe extends ge {
          constructor(II, LI, eI) {
            super(II, "twitter.com", LI, eI)
          }
        }

        function IA(II) {
          const {
            user: LI,
            _tokenResponse: eI
          } = II;
          return LI.isAnonymous && !eI ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(II) {
            var LI, eI;
            if (!II) return null;
            const {
              providerId: AI
            } = II, XI = II.rawUserInfo ? JSON.parse(II.rawUserInfo) : {}, aI = II.isNewUser || "identitytoolkit#SignupNewUserResponse" === II.kind;
            if (!AI && (null === II || void 0 === II ? void 0 : II.idToken)) {
              const AI = null === (eI = null === (LI = gI(II.idToken)) || void 0 === LI ? void 0 : LI.firebase) || void 0 === eI ? void 0 : eI.sign_in_provider;
              if (AI) return new te(aI, "anonymous" !== AI && "custom" !== AI ? AI : null)
            }
            if (!AI) return null;
            switch (AI) {
              case "facebook.com":
                return new Pe(aI, XI);
              case "github.com":
                return new be(aI, XI);
              case "google.com":
                return new ke(aI, XI);
              case "twitter.com":
                return new oe(aI, XI, II.screenName || null);
              case "custom":
              case "anonymous":
                return new te(aI, null);
              default:
                return new te(aI, AI, XI)
            }
          }(eI)
        }

        function LA(II, LI) {
          return (0, AI.M)(II).setPersistence(LI)
        }

        function eA(II) {
          return DL(II).initializeRecaptchaConfig()
        }

        function AA(II, LI, eI, XI) {
          return (0, AI.M)(II).onIdTokenChanged(LI, eI, XI)
        }

        function XA(II, LI, eI) {
          return (0, AI.M)(II).beforeAuthStateChanged(LI, eI)
        }

        function aA(II, LI, eI, XI) {
          return (0, AI.M)(II).onAuthStateChanged(LI, eI, XI)
        }

        function KA(II) {
          (0, AI.M)(II).useDeviceLanguage()
        }

        function SA(II, LI) {
          return (0, AI.M)(II).updateCurrentUser(LI)
        }

        function fA(II) {
          return (0, AI.M)(II).signOut()
        }
        async function GA(II) {
          return (0, AI.M)(II).delete()
        }
        class uA {
          constructor(II, LI, eI) {
            this.type = II, this.credential = LI, this.auth = eI
          }
          static _fromIdtoken(II, LI) {
            return new uA("enroll", II, LI)
          }
          static _fromMfaPendingCredential(II) {
            return new uA("signin", II)
          }
          toJSON() {
            const II = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [II]: this.credential
              }
            }
          }
          static fromJSON(II) {
            var LI, eI;
            if (null === II || void 0 === II ? void 0 : II.multiFactorSession) {
              if (null === (LI = II.multiFactorSession) || void 0 === LI ? void 0 : LI.pendingCredential) return uA._fromMfaPendingCredential(II.multiFactorSession.pendingCredential);
              if (null === (eI = II.multiFactorSession) || void 0 === eI ? void 0 : eI.idToken) return uA._fromIdtoken(II.multiFactorSession.idToken)
            }
            return null
          }
        }
        class yA {
          constructor(II, LI, eI) {
            this.session = II, this.hints = LI, this.signInResolver = eI
          }
          static _fromError(II, LI) {
            const eI = DL(II),
              AI = LI.customData._serverResponse,
              XI = (AI.mfaInfo || []).map((II => Ue._fromServerResponse(eI, II)));
            UI(AI.mfaPendingCredential, eI, "internal-error");
            const aI = uA._fromMfaPendingCredential(AI.mfaPendingCredential);
            return new yA(aI, XI, (async II => {
              const XI = await II._process(eI, aI);
              delete AI.mfaInfo, delete AI.mfaPendingCredential;
              const KI = Object.assign(Object.assign({}, AI), {
                idToken: XI.idToken,
                refreshToken: XI.refreshToken
              });
              switch (LI.operationType) {
                case "signIn":
                  const II = await ue._fromIdTokenResponse(eI, LI.operationType, KI);
                  return await eI._updateCurrentUser(II.user), II;
                case "reauthenticate":
                  return UI(LI.user, eI, "internal-error"), ue._forOperation(LI.user, LI.operationType, KI);
                default:
                  zI(eI, "internal-error")
              }
            }))
          }
          async resolveSignIn(II) {
            const LI = II;
            return this.signInResolver(LI)
          }
        }

        function TA(II, LI) {
          var eI;
          const XI = (0, AI.M)(II),
            aI = LI;
          return UI(LI.customData.operationType, XI, "argument-error"), UI(null === (eI = aI.customData._serverResponse) || void 0 === eI ? void 0 : eI.mfaPendingCredential, XI, "argument-error"), yA._fromError(XI, aI)
        }
        class HA {
          constructor(II) {
            this.user = II, this.enrolledFactors = [], II._onReload((LI => {
              LI.mfaInfo && (this.enrolledFactors = LI.mfaInfo.map((LI => Ue._fromServerResponse(II.auth, LI))))
            }))
          }
          static _fromUser(II) {
            return new HA(II)
          }
          async getSession() {
            return uA._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(II, LI) {
            const eI = II,
              AI = await this.getSession(),
              XI = await PI(this.user, eI._process(this.user.auth, AI, LI));
            return await this.user._updateTokensIfNecessary(XI), this.user.reload()
          }
          async unenroll(II) {
            const LI = "string" === typeof II ? II : II.uid,
              eI = await this.user.getIdToken();
            try {
              const II = await PI(this.user, (AI = this.user.auth, XI = {
                idToken: eI,
                mfaEnrollmentId: LI
              }, QI(AI, "POST", "/v2/accounts/mfaEnrollment:withdraw", jI(AI, XI))));
              this.enrolledFactors = this.enrolledFactors.filter((II => {
                let {
                  uid: eI
                } = II;
                return eI !== LI
              })), await this.user._updateTokensIfNecessary(II), await this.user.reload()
            } catch (aI) {
              throw aI
            }
            var AI, XI
          }
        }
        const vA = new WeakMap;

        function cA(II) {
          const LI = (0, AI.M)(II);
          return vA.has(LI) || vA.set(LI, HA._fromUser(LI)), vA.get(LI)
        }
        const JA = "__sak";
        class BA {
          constructor(II, LI) {
            this.storageRetriever = II, this.type = LI
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(JA, "1"), this.storage.removeItem(JA), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (II) {
              return Promise.resolve(!1)
            }
          }
          _set(II, LI) {
            return this.storage.setItem(II, JSON.stringify(LI)), Promise.resolve()
          }
          _get(II) {
            const LI = this.storage.getItem(II);
            return Promise.resolve(LI ? JSON.parse(LI) : null)
          }
          _remove(II) {
            return this.storage.removeItem(II), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class hA extends BA {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (II, LI) => this.onStorageEvent(II, LI), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const II = (0, AI.Q)();
              return TL(II) || hL(II)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (II) {
                return !1
              }
            }(), this.fallbackToPolling = pL(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(II) {
            for (const LI of Object.keys(this.listeners)) {
              const eI = this.storage.getItem(LI),
                AI = this.localCache[LI];
              eI !== AI && II(LI, AI, eI)
            }
          }
          onStorageEvent(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!II.key) return void this.forAllChangedKeys(((II, LI, eI) => {
              this.notifyListeners(II, eI)
            }));
            const eI = II.key;
            if (LI ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const AI = this.storage.getItem(eI);
              if (II.newValue !== AI) null !== II.newValue ? this.storage.setItem(eI, II.newValue) : this.storage.removeItem(eI);
              else if (this.localCache[eI] === II.newValue && !LI) return
            }
            const XI = () => {
                const II = this.storage.getItem(eI);
                (LI || this.localCache[eI] !== II) && this.notifyListeners(eI, II)
              },
              aI = this.storage.getItem(eI);
            (0, AI.Y)() && 10 === document.documentMode && aI !== II.newValue && II.newValue !== II.oldValue ? setTimeout(XI, 10) : XI()
          }
          notifyListeners(II, LI) {
            this.localCache[II] = LI;
            const eI = this.listeners[II];
            if (eI)
              for (const AI of Array.from(eI)) AI(LI ? JSON.parse(LI) : LI)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((II, LI, eI) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: II,
                  oldValue: LI,
                  newValue: eI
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
          _addListener(II, LI) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[II] || (this.listeners[II] = new Set, this.localCache[II] = this.storage.getItem(II)), this.listeners[II].add(LI)
          }
          _removeListener(II, LI) {
            this.listeners[II] && (this.listeners[II].delete(LI), 0 === this.listeners[II].size && delete this.listeners[II]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(II, LI) {
            await super._set(II, LI), this.localCache[II] = JSON.stringify(LI)
          }
          async _get(II) {
            const LI = await super._get(II);
            return this.localCache[II] = JSON.stringify(LI), LI
          }
          async _remove(II) {
            await super._remove(II), delete this.localCache[II]
          }
        }
        hA.type = "LOCAL";
        const pA = hA;
        class zA extends BA {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(II, LI) {}
          _removeListener(II, LI) {}
        }
        zA.type = "SESSION";
        const dA = zA;
        class CA {
          constructor(II) {
            this.eventTarget = II, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(II) {
            const LI = this.receivers.find((LI => LI.isListeningto(II)));
            if (LI) return LI;
            const eI = new CA(II);
            return this.receivers.push(eI), eI
          }
          isListeningto(II) {
            return this.eventTarget === II
          }
          async handleEvent(II) {
            const LI = II,
              {
                eventId: eI,
                eventType: AI,
                data: XI
              } = LI.data,
              aI = this.handlersMap[AI];
            if (!(null === aI || void 0 === aI ? void 0 : aI.size)) return;
            LI.ports[0].postMessage({
              status: "ack",
              eventId: eI,
              eventType: AI
            });
            const KI = Array.from(aI).map((async II => II(LI.origin, XI))),
              SI = await
            function(II) {
              return Promise.all(II.map((async II => {
                try {
                  return {
                    fulfilled: !0,
                    value: await II
                  }
                } catch (LI) {
                  return {
                    fulfilled: !1,
                    reason: LI
                  }
                }
              })))
            }(KI);
            LI.ports[0].postMessage({
              status: "done",
              eventId: eI,
              eventType: AI,
              response: SI
            })
          }
          _subscribe(II, LI) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[II] || (this.handlersMap[II] = new Set), this.handlersMap[II].add(LI)
          }
          _unsubscribe(II, LI) {
            this.handlersMap[II] && LI && this.handlersMap[II].delete(LI), LI && 0 !== this.handlersMap[II].size || delete this.handlersMap[II], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function wA() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            eI = "";
          for (let AI = 0; AI < LI; AI++) eI += Math.floor(10 * Math.random());
          return II + eI
        }
        CA.receivers = [];
        class mA {
          constructor(II) {
            this.target = II, this.handlers = new Set
          }
          removeMessageHandler(II) {
            II.messageChannel && (II.messageChannel.port1.removeEventListener("message", II.vT), II.messageChannel.port1.close()), this.handlers.delete(II)
          }
          async _send(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const AI = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!AI) throw new Error("connection_unavailable");
            let XI, aI;
            return new Promise(((KI, SI) => {
              const fI = wA("", 20);
              AI.port1.start();
              const GI = setTimeout((() => {
                SI(new Error("unsupported_event"))
              }), eI);
              aI = {
                messageChannel: AI,
                vT(II) {
                  const LI = II;
                  if (LI.data.eventId === fI) switch (LI.data.status) {
                    case "ack":
                      clearTimeout(GI), XI = setTimeout((() => {
                        SI(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(XI), KI(LI.data.response);
                      break;
                    default:
                      clearTimeout(GI), clearTimeout(XI), SI(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(aI), AI.port1.addEventListener("message", aI.vT), this.target.postMessage({
                eventType: II,
                eventId: fI,
                data: LI
              }, [AI.port2])
            })).finally((() => {
              aI && this.removeMessageHandler(aI)
            }))
          }
        }

        function UA() {
          return window
        }

        function sA() {
          return "undefined" !== typeof UA().WorkerGlobalScope && "function" === typeof UA().importScripts
        }
        const WA = "firebaseLocalStorageDb",
          FA = "firebaseLocalStorage",
          lA = "fbase_key";
        class nA {
          constructor(II) {
            this.request = II
          }
          toPromise() {
            return new Promise(((II, LI) => {
              this.request.addEventListener("success", (() => {
                II(this.request.result)
              })), this.request.addEventListener("error", (() => {
                LI(this.request.error)
              }))
            }))
          }
        }

        function DA(II, LI) {
          return II.transaction([FA], LI ? "readwrite" : "readonly").objectStore(FA)
        }

        function OA() {
          const II = indexedDB.open(WA, 1);
          return new Promise(((LI, eI) => {
            II.addEventListener("error", (() => {
              eI(II.error)
            })), II.addEventListener("upgradeneeded", (() => {
              const LI = II.result;
              try {
                LI.createObjectStore(FA, {
                  keyPath: lA
                })
              } catch (AI) {
                eI(AI)
              }
            })), II.addEventListener("success", (async () => {
              const eI = II.result;
              eI.objectStoreNames.contains(FA) ? LI(eI) : (eI.close(), await
                function() {
                  const II = indexedDB.deleteDatabase(WA);
                  return new nA(II).toPromise()
                }(), LI(await OA()))
            }))
          }))
        }
        async function MA(II, LI, eI) {
          const AI = DA(II, !0).put({
            [lA]: LI,
            value: eI
          });
          return new nA(AI).toPromise()
        }

        function NA(II, LI) {
          const eI = DA(II, !0).delete(LI);
          return new nA(eI).toPromise()
        }
        class ZA {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await OA()), this.db
          }
          async _withRetries(II) {
            let LI = 0;
            for (;;) try {
              const LI = await this._openDb();
              return await II(LI)
            } catch (eI) {
              if (LI++ > 3) throw eI;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return sA() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = CA._getInstance(sA() ? self : null), this.receiver._subscribe("keyChanged", (async (II, LI) => ({
              keyProcessed: (await this._poll()).includes(LI.key)
            }))), this.receiver._subscribe("ping", (async (II, LI) => ["keyChanged"]))
          }
          async initializeSender() {
            var II, LI;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (II) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new mA(this.activeServiceWorker);
            const eI = await this.sender._send("ping", {}, 800);
            eI && (null === (II = eI[0]) || void 0 === II ? void 0 : II.fulfilled) && (null === (LI = eI[0]) || void 0 === LI ? void 0 : LI.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(II) {
            if (this.sender && this.activeServiceWorker && function() {
                var II;
                return (null === (II = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === II ? void 0 : II.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: II
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (LI) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const II = await OA();
              return await MA(II, JA, "1"), await NA(II, JA), !0
            } catch (II) {}
            return !1
          }
          async _withPendingWrite(II) {
            this.pendingWrites++;
            try {
              await II()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(II, LI) {
            return this._withPendingWrite((async () => (await this._withRetries((eI => MA(eI, II, LI))), this.localCache[II] = LI, this.notifyServiceWorker(II))))
          }
          async _get(II) {
            const LI = await this._withRetries((LI => async function(II, LI) {
              const eI = DA(II, !1).get(LI),
                AI = await new nA(eI).toPromise();
              return void 0 === AI ? null : AI.value
            }(LI, II)));
            return this.localCache[II] = LI, LI
          }
          async _remove(II) {
            return this._withPendingWrite((async () => (await this._withRetries((LI => NA(LI, II))), delete this.localCache[II], this.notifyServiceWorker(II))))
          }
          async _poll() {
            const II = await this._withRetries((II => {
              const LI = DA(II, !1).getAll();
              return new nA(LI).toPromise()
            }));
            if (!II) return [];
            if (0 !== this.pendingWrites) return [];
            const LI = [],
              eI = new Set;
            for (const {
                fbase_key: AI,
                value: XI
              }
              of II) eI.add(AI), JSON.stringify(this.localCache[AI]) !== JSON.stringify(XI) && (this.notifyListeners(AI, XI), LI.push(AI));
            for (const AI of Object.keys(this.localCache)) this.localCache[AI] && !eI.has(AI) && (this.notifyListeners(AI, null), LI.push(AI));
            return LI
          }
          notifyListeners(II, LI) {
            this.localCache[II] = LI;
            const eI = this.listeners[II];
            if (eI)
              for (const AI of Array.from(eI)) AI(LI)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(II, LI) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[II] || (this.listeners[II] = new Set, this._get(II)), this.listeners[II].add(LI)
          }
          _removeListener(II, LI) {
            this.listeners[II] && (this.listeners[II].delete(LI), 0 === this.listeners[II].size && delete this.listeners[II]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        ZA.type = "LOCAL";
        const jA = ZA;
        const QA = 1e12;
        class iA {
          constructor(II) {
            this.auth = II, this.counter = QA, this._widgets = new Map
          }
          render(II, LI) {
            const eI = this.counter;
            return this._widgets.set(eI, new VA(II, this.auth.name, LI || {})), this.counter++, eI
          }
          reset(II) {
            var LI;
            const eI = II || QA;
            null === (LI = this._widgets.get(eI)) || void 0 === LI || LI.delete(), this._widgets.delete(eI)
          }
          getResponse(II) {
            var LI;
            const eI = II || QA;
            return (null === (LI = this._widgets.get(eI)) || void 0 === LI ? void 0 : LI.getResponse()) || ""
          }
          async execute(II) {
            var LI;
            const eI = II || QA;
            return null === (LI = this._widgets.get(eI)) || void 0 === LI || LI.execute(), ""
          }
        }
        class VA {
          constructor(II, LI, eI) {
            this.params = eI, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const AI = "string" === typeof II ? document.getElementById(II) : II;
            UI(AI, "argument-error", {
              appName: LI
            }), this.container = AI, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(II) {
                const LI = [],
                  eI = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let AI = 0; AI < II; AI++) LI.push(eI.charAt(Math.floor(Math.random() * eI.length)));
                return LI.join("")
              }(50);
              const {
                callback: II,
                "expired-callback": LI
              } = this.params;
              if (II) try {
                II(this.responseToken)
              } catch (eI) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, LI) try {
                  LI()
                } catch (eI) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const EA = sL("rcb"),
          xA = new DI(3e4, 6e4);
        class YA {
          constructor() {
            var II;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (II = UA().grecaptcha) || void 0 === II ? void 0 : II.render)
          }
          load(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return UI(function(II) {
              return II.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(II)
            }(LI), II, "argument-error"), this.shouldResolveImmediately(LI) && CL(UA().grecaptcha) ? Promise.resolve(UA().grecaptcha) : new Promise(((eI, XI) => {
              const aI = UA().setTimeout((() => {
                XI(dI(II, "network-request-failed"))
              }), xA.get());
              UA()[EA] = () => {
                UA().clearTimeout(aI), delete UA()[EA];
                const AI = UA().grecaptcha;
                if (!AI || !CL(AI)) return void XI(dI(II, "internal-error"));
                const KI = AI.render;
                AI.render = (II, LI) => {
                  const eI = KI(II, LI);
                  return this.counter++, eI
                }, this.hostLanguage = LI, eI(AI)
              };
              UL(`https://www.google.com/recaptcha/api.js??${(0,AI.lb)({onload:EA,render:"explicit",hl:LI})}`).catch((() => {
                clearTimeout(aI), XI(dI(II, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(II) {
            var LI;
            return !!(null === (LI = UA().grecaptcha) || void 0 === LI ? void 0 : LI.render) && (II === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class rA {
          async load(II) {
            return new iA(II)
          }
          clearedOneInstance() {}
        }
        const RA = "recaptcha",
          qA = {
            theme: "light",
            type: "image"
          };
        class tA {
          constructor(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, qA),
              eI = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = LI, this.type = RA, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = DL(eI), this.isInvisible = "invisible" === this.parameters.size, UI("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const AI = "string" === typeof II ? document.getElementById(II) : II;
            UI(AI, this.auth, "argument-error"), this.container = AI, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new rA : new YA, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const II = await this.render(),
              LI = this.getAssertedRecaptcha(),
              eI = LI.getResponse(II);
            return eI || new Promise((eI => {
              const AI = II => {
                II && (this.tokenChangeListeners.delete(AI), eI(II))
              };
              this.tokenChangeListeners.add(AI), this.isInvisible && LI.execute(II)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (II) {
              return Promise.reject(II)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((II => {
              throw this.renderPromise = null, II
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((II => {
              this.container.removeChild(II)
            }))
          }
          validateStartingState() {
            UI(!this.parameters.sitekey, this.auth, "argument-error"), UI(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), UI("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(II) {
            return LI => {
              if (this.tokenChangeListeners.forEach((II => II(LI))), "function" === typeof II) II(LI);
              else if ("string" === typeof II) {
                const eI = UA()[II];
                "function" === typeof eI && eI(LI)
              }
            }
          }
          assertNotDestroyed() {
            UI(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let II = this.container;
              if (!this.isInvisible) {
                const LI = document.createElement("div");
                II.appendChild(LI), II = LI
              }
              this.widgetId = this.getAssertedRecaptcha().render(II, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            UI(lI() && !sA(), this.auth, "internal-error"), await
            function() {
              let II = null;
              return new Promise((LI => {
                "complete" !== document.readyState ? (II = () => LI(), window.addEventListener("load", II)) : LI()
              })).catch((LI => {
                throw II && window.removeEventListener("load", II), LI
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const II = await async function(II) {
              return (await QI(II, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            UI(II, this.auth, "internal-error"), this.parameters.sitekey = II
          }
          getAssertedRecaptcha() {
            return UI(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class gA {
          constructor(II, LI) {
            this.verificationId = II, this.onConfirmation = LI
          }
          confirm(II) {
            const LI = PL._fromVerification(this.verificationId, II);
            return this.onConfirmation(LI)
          }
        }
        async function PA(II, LI, eI) {
          const XI = DL(II),
            aI = await oA(XI, LI, (0, AI.M)(eI));
          return new gA(aI, (II => de(XI, II)))
        }
        async function bA(II, LI, eI) {
          const XI = (0, AI.M)(II);
          await he(!1, XI, "phone");
          const aI = await oA(XI.auth, LI, (0, AI.M)(eI));
          return new gA(aI, (II => Ce(XI, II)))
        }
        async function kA(II, LI, eI) {
          const XI = (0, AI.M)(II),
            aI = await oA(XI.auth, LI, (0, AI.M)(eI));
          return new gA(aI, (II => we(XI, II)))
        }
        async function oA(II, LI, eI) {
          var AI;
          const XI = await eI.verify();
          try {
            let aI;
            if (UI("string" === typeof XI, II, "argument-error"), UI(eI.type === RA, II, "argument-error"), aI = "string" === typeof LI ? {
                phoneNumber: LI
              } : LI, "session" in aI) {
              const LI = aI.session;
              if ("phoneNumber" in aI) {
                UI("enroll" === LI.type, II, "internal-error");
                const eI = await
                function(II, LI) {
                  return QI(II, "POST", "/v2/accounts/mfaEnrollment:start", jI(II, LI))
                }(II, {
                  idToken: LI.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: aI.phoneNumber,
                    recaptchaToken: XI
                  }
                });
                return eI.phoneSessionInfo.sessionInfo
              } {
                UI("signin" === LI.type, II, "internal-error");
                const eI = (null === (AI = aI.multiFactorHint) || void 0 === AI ? void 0 : AI.uid) || aI.multiFactorUid;
                UI(eI, II, "missing-multi-factor-info");
                const KI = await
                function(II, LI) {
                  return QI(II, "POST", "/v2/accounts/mfaSignIn:start", jI(II, LI))
                }(II, {
                  mfaPendingCredential: LI.credential,
                  mfaEnrollmentId: eI,
                  phoneSignInInfo: {
                    recaptchaToken: XI
                  }
                });
                return KI.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: LI
              } = await async function(II, LI) {
                return QI(II, "POST", "/v1/accounts:sendVerificationCode", jI(II, LI))
              }(II, {
                phoneNumber: aI.phoneNumber,
                recaptchaToken: XI
              });
              return LI
            }
          } finally {
            eI._reset()
          }
        }
        async function IX(II, LI) {
          await Be((0, AI.M)(II), LI)
        }
        class LX {
          constructor(II) {
            this.providerId = LX.PROVIDER_ID, this.auth = DL(II)
          }
          verifyPhoneNumber(II, LI) {
            return oA(this.auth, II, (0, AI.M)(LI))
          }
          static credential(II, LI) {
            return PL._fromVerification(II, LI)
          }
          static credentialFromResult(II) {
            const LI = II;
            return LX.credentialFromTaggedObject(LI)
          }
          static credentialFromError(II) {
            return LX.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: LI
            } = II;
            if (!LI) return null;
            const {
              phoneNumber: eI,
              temporaryProof: AI
            } = LI;
            return eI && AI ? PL._fromTokenResponse(eI, AI) : null
          }
        }

        function eX(II, LI) {
          return LI ? aL(LI) : (UI(II._popupRedirectResolver, II, "argument-error"), II._popupRedirectResolver)
        }
        LX.PROVIDER_ID = "phone", LX.PHONE_SIGN_IN_METHOD = "phone";
        class AX extends QL {
          constructor(II) {
            super("custom", "custom"), this.params = II
          }
          _getIdTokenResponse(II) {
            return qL(II, this._buildIdpRequest())
          }
          _linkToIdToken(II, LI) {
            return qL(II, this._buildIdpRequest(LI))
          }
          _getReauthenticationResolver(II) {
            return qL(II, this._buildIdpRequest())
          }
          _buildIdpRequest(II) {
            const LI = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return II && (LI.idToken = II), LI
          }
        }

        function XX(II) {
          return ze(II.auth, new AX(II), II.bypassAuthState)
        }

        function aX(II) {
          const {
            auth: LI,
            user: eI
          } = II;
          return UI(eI, LI, "internal-error"), pe(eI, new AX(II), II.bypassAuthState)
        }
        async function KX(II) {
          const {
            auth: LI,
            user: eI
          } = II;
          return UI(eI, LI, "internal-error"), Be(eI, new AX(II), II.bypassAuthState)
        }
        class SX {
          constructor(II, LI, eI, AI) {
            let XI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = II, this.resolver = eI, this.user = AI, this.bypassAuthState = XI, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(LI) ? LI : [LI]
          }
          execute() {
            return new Promise((async (II, LI) => {
              this.pendingPromise = {
                resolve: II,
                reject: LI
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (eI) {
                this.reject(eI)
              }
            }))
          }
          async onAuthEvent(II) {
            const {
              urlResponse: LI,
              sessionId: eI,
              postBody: AI,
              tenantId: XI,
              error: aI,
              type: KI
            } = II;
            if (aI) return void this.reject(aI);
            const SI = {
              auth: this.auth,
              requestUri: LI,
              sessionId: eI,
              tenantId: XI || void 0,
              postBody: AI || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(KI)(SI))
            } catch (fI) {
              this.reject(fI)
            }
          }
          onError(II) {
            this.reject(II)
          }
          getIdpTask(II) {
            switch (II) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return XX;
              case "linkViaPopup":
              case "linkViaRedirect":
                return KX;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return aX;
              default:
                zI(this.auth, "internal-error")
            }
          }
          resolve(II) {
            WI(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(II), this.unregisterAndCleanUp()
          }
          reject(II) {
            WI(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(II), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const fX = new DI(2e3, 1e4);
        async function GX(II, LI, eI) {
          const AI = DL(II);
          wI(II, LI, Ie);
          const XI = eX(AI, eI);
          return new TX(AI, "signInViaPopup", LI, XI).executeNotNull()
        }
        async function uX(II, LI, eI) {
          const XI = (0, AI.M)(II);
          wI(XI.auth, LI, Ie);
          const aI = eX(XI.auth, eI);
          return new TX(XI.auth, "reauthViaPopup", LI, aI, XI).executeNotNull()
        }
        async function yX(II, LI, eI) {
          const XI = (0, AI.M)(II);
          wI(XI.auth, LI, Ie);
          const aI = eX(XI.auth, eI);
          return new TX(XI.auth, "linkViaPopup", LI, aI, XI).executeNotNull()
        }
        class TX extends SX {
          constructor(II, LI, eI, AI, XI) {
            super(II, LI, AI, XI), this.provider = eI, this.authWindow = null, this.pollId = null, TX.currentPopupAction && TX.currentPopupAction.cancel(), TX.currentPopupAction = this
          }
          async executeNotNull() {
            const II = await this.execute();
            return UI(II, this.auth, "internal-error"), II
          }
          async onExecution() {
            WI(1 === this.filter.length, "Popup operations only handle one event");
            const II = wA();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], II), this.authWindow.associatedEvent = II, this.resolver._originValidation(this.auth).catch((II => {
              this.reject(II)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (II => {
              II || this.reject(dI(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var II;
            return (null === (II = this.authWindow) || void 0 === II ? void 0 : II.associatedEvent) || null
          }
          cancel() {
            this.reject(dI(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, TX.currentPopupAction = null
          }
          pollUserCancellation() {
            const II = () => {
              var LI, eI;
              (null === (eI = null === (LI = this.authWindow) || void 0 === LI ? void 0 : LI.window) || void 0 === eI ? void 0 : eI.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(dI(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(II, fX.get())
            };
            II()
          }
        }
        TX.currentPopupAction = null;
        const HX = "pendingRedirect",
          vX = new Map;
        class cX extends SX {
          constructor(II, LI) {
            super(II, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], LI, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let II = vX.get(this.auth._key());
            if (!II) {
              try {
                const LI = await async function(II, LI) {
                  const eI = pX(LI),
                    AI = hX(II);
                  if (!await AI._isAvailable()) return !1;
                  const XI = "true" === await AI._get(eI);
                  return await AI._remove(eI), XI
                }(this.resolver, this.auth) ? await super.execute() : null;
                II = () => Promise.resolve(LI)
              } catch (LI) {
                II = () => Promise.reject(LI)
              }
              vX.set(this.auth._key(), II)
            }
            return this.bypassAuthState || vX.set(this.auth._key(), (() => Promise.resolve(null))), II()
          }
          async onAuthEvent(II) {
            if ("signInViaRedirect" === II.type) return super.onAuthEvent(II);
            if ("unknown" !== II.type) {
              if (II.eventId) {
                const LI = await this.auth._redirectUserForId(II.eventId);
                if (LI) return this.user = LI, super.onAuthEvent(II);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function JX(II, LI) {
          return hX(II)._set(pX(LI), "true")
        }

        function BX(II, LI) {
          vX.set(II._key(), LI)
        }

        function hX(II) {
          return aL(II._redirectPersistence)
        }

        function pX(II) {
          return fL(HX, II.config.apiKey, II.name)
        }

        function zX(II, LI, eI) {
          return async function(II, LI, eI) {
            const AI = DL(II);
            wI(II, LI, Ie), await AI._initializationPromise;
            const XI = eX(AI, eI);
            return await JX(XI, AI), XI._openRedirect(AI, LI, "signInViaRedirect")
          }(II, LI, eI)
        }

        function dX(II, LI, eI) {
          return async function(II, LI, eI) {
            const XI = (0, AI.M)(II);
            wI(XI.auth, LI, Ie), await XI.auth._initializationPromise;
            const aI = eX(XI.auth, eI);
            await JX(aI, XI.auth);
            const KI = await UX(XI);
            return aI._openRedirect(XI.auth, LI, "reauthViaRedirect", KI)
          }(II, LI, eI)
        }

        function CX(II, LI, eI) {
          return async function(II, LI, eI) {
            const XI = (0, AI.M)(II);
            wI(XI.auth, LI, Ie), await XI.auth._initializationPromise;
            const aI = eX(XI.auth, eI);
            await he(!1, XI, LI.providerId), await JX(aI, XI.auth);
            const KI = await UX(XI);
            return aI._openRedirect(XI.auth, LI, "linkViaRedirect", KI)
          }(II, LI, eI)
        }
        async function wX(II, LI) {
          return await DL(II)._initializationPromise, mX(II, LI, !1)
        }
        async function mX(II, LI) {
          let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const AI = DL(II),
            XI = eX(AI, LI),
            aI = new cX(AI, XI, eI),
            KI = await aI.execute();
          return KI && !eI && (delete KI.user._redirectEventId, await AI._persistUserIfCurrent(KI.user), await AI._setRedirectUser(null, LI)), KI
        }
        async function UX(II) {
          const LI = wA(`${II.uid}:::`);
          return II._redirectEventId = LI, await II.auth._setRedirectUser(II), await II.auth._persistUserIfCurrent(II), LI
        }
        class sX {
          constructor(II) {
            this.auth = II, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(II) {
            this.consumers.add(II), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, II) && (this.sendToConsumer(this.queuedRedirectEvent, II), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(II) {
            this.consumers.delete(II)
          }
          onEvent(II) {
            if (this.hasEventBeenHandled(II)) return !1;
            let LI = !1;
            return this.consumers.forEach((eI => {
              this.isEventForConsumer(II, eI) && (LI = !0, this.sendToConsumer(II, eI), this.saveEventToCache(II))
            })), this.hasHandledPotentialRedirect || ! function(II) {
              switch (II.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return FX(II);
                default:
                  return !1
              }
            }(II) || (this.hasHandledPotentialRedirect = !0, LI || (this.queuedRedirectEvent = II, LI = !0)), LI
          }
          sendToConsumer(II, LI) {
            var eI;
            if (II.error && !FX(II)) {
              const AI = (null === (eI = II.error.code) || void 0 === eI ? void 0 : eI.split("auth/")[1]) || "internal-error";
              LI.onError(dI(this.auth, AI))
            } else LI.onAuthEvent(II)
          }
          isEventForConsumer(II, LI) {
            const eI = null === LI.eventId || !!II.eventId && II.eventId === LI.eventId;
            return LI.filter.includes(II.type) && eI
          }
          hasEventBeenHandled(II) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(WX(II))
          }
          saveEventToCache(II) {
            this.cachedEventUids.add(WX(II)), this.lastProcessedEventTime = Date.now()
          }
        }

        function WX(II) {
          return [II.type, II.eventId, II.sessionId, II.tenantId].filter((II => II)).join("-")
        }

        function FX(II) {
          let {
            type: LI,
            error: eI
          } = II;
          return "unknown" === LI && "auth/no-auth-event" === (null === eI || void 0 === eI ? void 0 : eI.code)
        }
        const lX = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          nX = /^https?/;
        async function DX(II) {
          if (II.config.emulator) return;
          const {
            authorizedDomains: LI
          } = await async function(II) {
            return QI(II, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(II);
          for (const AI of LI) try {
            if (OX(AI)) return
          } catch (eI) {}
          zI(II, "unauthorized-domain")
        }

        function OX(II) {
          const LI = FI(),
            {
              protocol: eI,
              hostname: AI
            } = new URL(LI);
          if (II.startsWith("chrome-extension://")) {
            const XI = new URL(II);
            return "" === XI.hostname && "" === AI ? "chrome-extension:" === eI && II.replace("chrome-extension://", "") === LI.replace("chrome-extension://", "") : "chrome-extension:" === eI && XI.hostname === AI
          }
          if (!nX.test(eI)) return !1;
          if (lX.test(II)) return AI === II;
          const XI = II.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + XI + "|" + XI + ")$", "i").test(AI)
        }
        const MX = new DI(3e4, 6e4);

        function NX() {
          const II = UA().___jsl;
          if (null === II || void 0 === II ? void 0 : II.H)
            for (const LI of Object.keys(II.H))
              if (II.H[LI].r = II.H[LI].r || [], II.H[LI].L = II.H[LI].L || [], II.H[LI].r = [...II.H[LI].L], II.CP)
                for (let eI = 0; eI < II.CP.length; eI++) II.CP[eI] = null
        }
        let ZX = null;

        function jX(II) {
          return ZX = ZX || function(II) {
            return new Promise(((LI, eI) => {
              var AI, XI, aI;

              function KI() {
                NX(), gapi.load("gapi.iframes", {
                  callback: () => {
                    LI(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    NX(), eI(dI(II, "network-request-failed"))
                  },
                  timeout: MX.get()
                })
              }
              if (null === (XI = null === (AI = UA().gapi) || void 0 === AI ? void 0 : AI.iframes) || void 0 === XI ? void 0 : XI.Iframe) LI(gapi.iframes.getContext());
              else {
                if (!(null === (aI = UA().gapi) || void 0 === aI ? void 0 : aI.load)) {
                  const LI = sL("iframefcb");
                  return UA()[LI] = () => {
                    gapi.load ? KI() : eI(dI(II, "network-request-failed"))
                  }, UL(`https://apis.google.com/js/api.js?onload=${LI}`).catch((II => eI(II)))
                }
                KI()
              }
            })).catch((II => {
              throw ZX = null, II
            }))
          }(II), ZX
        }
        const QX = new DI(5e3, 15e3),
          iX = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          VX = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function EX(II) {
          const LI = II.config;
          UI(LI.authDomain, II, "auth-domain-config-required");
          const eI = LI.emulator ? OI(LI, "emulator/auth/iframe") : `https://${II.config.authDomain}/__/auth/iframe`,
            aI = {
              apiKey: LI.apiKey,
              appName: II.name,
              v: XI.d
            },
            KI = VX.get(II.config.apiHost);
          KI && (aI.eid = KI);
          const SI = II._getFrameworks();
          return SI.length && (aI.fw = SI.join(",")), `${eI}?${(0,AI.lb)(aI).slice(1)}`
        }
        const xX = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class YX {
          constructor(II) {
            this.window = II, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (II) {}
          }
        }

        function rX(II, LI, eI) {
          let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            aI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const KI = Math.max((window.screen.availHeight - aI) / 2, 0).toString(),
            SI = Math.max((window.screen.availWidth - XI) / 2, 0).toString();
          let fI = "";
          const GI = Object.assign(Object.assign({}, xX), {
              width: XI.toString(),
              height: aI.toString(),
              top: KI,
              left: SI
            }),
            uI = (0, AI.Q)().toLowerCase();
          eI && (fI = HL(uI) ? "_blank" : eI), yL(uI) && (LI = LI || "http://localhost", GI.scrollbars = "yes");
          const yI = Object.entries(GI).reduce(((II, LI) => {
            let [eI, AI] = LI;
            return `${II}${eI}=${AI},`
          }), "");
          if (function() {
              var II;
              return hL(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AI.Q)()) && !!(null === (II = window.navigator) || void 0 === II ? void 0 : II.standalone)
            }(uI) && "_self" !== fI) return function(II, LI) {
            const eI = document.createElement("a");
            eI.href = II, eI.target = LI;
            const AI = document.createEvent("MouseEvent");
            AI.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), eI.dispatchEvent(AI)
          }(LI || "", fI), new YX(null);
          const TI = window.open(LI || "", fI, yI);
          UI(TI, II, "popup-blocked");
          try {
            TI.focus()
          } catch (HI) {}
          return new YX(TI)
        }
        const RX = "__/auth/handler",
          qX = "emulator/auth/handler",
          tX = encodeURIComponent("fac");
        async function gX(II, LI, eI, aI, KI, SI) {
            UI(II.config.authDomain, II, "auth-domain-config-required"), UI(II.config.apiKey, II, "invalid-api-key");
            const fI = {
              apiKey: II.config.apiKey,
              appName: II.name,
              authType: eI,
              redirectUrl: aI,
              v: XI.d,
              eventId: KI
            };
            if (LI instanceof Ie) {
              LI.setDefaultLanguage(II.languageCode), fI.providerId = LI.providerId || "", (0, AI.W)(LI.getCustomParameters()) || (fI.customParameters = JSON.stringify(LI.getCustomParameters()));
              for (const [II, LI] of Object.entries(SI || {})) fI[II] = LI
            }
            if (LI instanceof Le) {
              const II = LI.getScopes().filter((II => "" !== II));
              II.length > 0 && (fI.scopes = II.join(","))
            }
            II.tenantId && (fI.tid = II.tenantId);
            const GI = fI;
            for (const AI of Object.keys(GI)) void 0 === GI[AI] && delete GI[AI];
            const uI = await II._getAppCheckToken(),
              yI = uI ? `#${tX}=${encodeURIComponent(uI)}` : "";
            return `${function(II){let{config:LI}=II;if(!LI.emulator)return`
            https: //${LI.authDomain}/${RX}`;return OI(LI,qX)}(II)}?${(0,AI.lb)(GI).slice(1)}${yI}`}const PX="webStorageSupport";const bX=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=dA,this._completeRedirectFn=mX,this._overrideRedirectResult=BX}async _openPopup(II,LI,eI,AI){var XI;WI(null===(XI=this.eventManagers[II._key()])||void 0===XI?void 0:XI.manager,"_initialize() not called before _openPopup()");return rX(II,await gX(II,LI,eI,FI(),AI),wA())}async _openRedirect(II,LI,eI,AI){await this._originValidation(II);return function(II){UA().location.href=II}(await gX(II,LI,eI,FI(),AI)),new Promise((()=>{}))}_initialize(II){const LI=II._key();if(this.eventManagers[LI]){const{manager:II,promise:eI}=this.eventManagers[LI];return II?Promise.resolve(II):(WI(eI,"If manager is not set, promise should be"),eI)}const eI=this.initAndGetManager(II);return this.eventManagers[LI]={promise:eI},eI.catch((()=>{delete this.eventManagers[LI]})),eI}async initAndGetManager(II){const LI=await async function(II){const LI=await jX(II),eI=UA().gapi;return UI(eI,II,"internal-error"),LI.open({where:document.body,url:EX(II),messageHandlersFilter:eI.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:iX,dontclear:!0},(LI=>new Promise((async(eI,AI)=>{await LI.restyle({setHideOnLeave:!1});const XI=dI(II,"network-request-failed"),aI=UA().setTimeout((()=>{AI(XI)}),QX.get());function KI(){UA().clearTimeout(aI),eI(LI)}LI.ping(KI).then(KI,(()=>{AI(XI)}))}))))}(II),eI=new sX(II);return LI.register("authEvent",(LI=>{UI(null===LI||void 0===LI?void 0:LI.authEvent,II,"invalid-auth-event");return{status:eI.onEvent(LI.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[II._key()]={manager:eI},this.iframes[II._key()]=LI,eI}_isIframeWebStorageSupported(II,LI){this.iframes[II._key()].send(PX,{type:PX},(eI=>{var AI;const XI=null===(AI=null===eI||void 0===eI?void 0:eI[0])||void 0===AI?void 0:AI[PX];void 0!==XI&&LI(!!XI),zI(II,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(II){const LI=II._key();return this.originValidationPromises[LI]||(this.originValidationPromises[LI]=DX(II)),this.originValidationPromises[LI]}get _shouldInitProactively(){return pL()||TL()||hL()}};class kX{constructor(II){this.factorId=II}_process(II,LI,eI){switch(LI.type){case"enroll":return this._finalizeEnroll(II,LI.credential,eI);case"signin":return this._finalizeSignIn(II,LI.credential);default:return sI("unexpected MultiFactorSessionType")}}}class oX extends kX{constructor(II){super("phone"),this.credential=II}static _fromCredential(II){return new oX(II)}_finalizeEnroll(II,LI,eI){return function(II,LI){return QI(II,"POST","/v2/accounts/mfaEnrollment:finalize",jI(II,LI))}(II,{idToken:LI,displayName:eI,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(II,LI){return function(II,LI){return QI(II,"POST","/v2/accounts/mfaSignIn:finalize",jI(II,LI))}(II,{mfaPendingCredential:LI,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class Ia{constructor(){}static assertion(II){return oX._fromCredential(II)}}Ia.FACTOR_ID="phone";class La{static assertionForEnrollment(II,LI){return ea._fromSecret(II,LI)}static assertionForSignIn(II,LI){return ea._fromEnrollmentId(II,LI)}static async generateSecret(II){const LI=II;UI("undefined"!==typeof LI.auth,"internal-error");const eI=await(AI=LI.auth,XI={idToken:LI.credential,totpEnrollmentInfo:{}},QI(AI,"POST","/v2/accounts/mfaEnrollment:start",jI(AI,XI)));var AI,XI;return Aa._fromStartTotpMfaEnrollmentResponse(eI,LI.auth)}}La.FACTOR_ID="totp";class ea extends kX{constructor(II,LI,eI){super("totp"),this.otp=II,this.enrollmentId=LI,this.secret=eI}static _fromSecret(II,LI){return new ea(LI,void 0,II)}static _fromEnrollmentId(II,LI){return new ea(LI,II)}async _finalizeEnroll(II,LI,eI){return UI("undefined"!==typeof this.secret,II,"argument-error"),function(II,LI){return QI(II,"POST","/v2/accounts/mfaEnrollment:finalize",jI(II,LI))}(II,{idToken:LI,displayName:eI,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(II,LI){UI(void 0!==this.enrollmentId&&void 0!==this.otp,II,"argument-error");const eI={verificationCode:this.otp};return function(II,LI){return QI(II,"POST","/v2/accounts/mfaSignIn:finalize",jI(II,LI))}(II,{mfaPendingCredential:LI,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:eI})}}class Aa{constructor(II,LI,eI,AI,XI,aI,KI){this.sessionInfo=aI,this.auth=KI,this.secretKey=II,this.hashingAlgorithm=LI,this.codeLength=eI,this.codeIntervalSeconds=AI,this.enrollmentCompletionDeadline=XI}static _fromStartTotpMfaEnrollmentResponse(II,LI){return new Aa(II.totpSessionInfo.sharedSecretKey,II.totpSessionInfo.hashingAlgorithm,II.totpSessionInfo.verificationCodeLength,II.totpSessionInfo.periodSec,new Date(II.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),II.totpSessionInfo.sessionInfo,LI)}_makeTotpVerificationInfo(II){return{sessionInfo:this.sessionInfo,verificationCode:II}}generateQrCodeUrl(II,LI){var eI;let AI=!1;return(Xa(II)||Xa(LI))&&(AI=!0),AI&&(Xa(II)&&(II=(null===(eI=this.auth.currentUser)||void 0===eI?void 0:eI.email)||"unknownuser"),Xa(LI)&&(LI=this.auth.name)),`otpauth://totp/${LI}:${II}?secret=${this.secretKey}&issuer=${LI}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function Xa(II){return"undefined"===typeof II||0===(null===II||void 0===II?void 0:II.length)}var aa="@firebase/auth",Ka="0.23.2";class Sa{constructor(II){this.auth=II,this.internalListeners=new Map}getUid(){var II;return this.assertAuthConfigured(),(null===(II=this.auth.currentUser)||void 0===II?void 0:II.uid)||null}async getToken(II){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(II)}}addAuthTokenListener(II){if(this.assertAuthConfigured(),this.internalListeners.has(II))return;const LI=this.auth.onIdTokenChanged((LI=>{II((null===LI||void 0===LI?void 0:LI.stsTokenManager.accessToken)||null)}));this.internalListeners.set(II,LI),this.updateProactiveRefresh()}removeAuthTokenListener(II){this.assertAuthConfigured();const LI=this.internalListeners.get(II);LI&&(this.internalListeners.delete(II),LI(),this.updateProactiveRefresh())}assertAuthConfigured(){UI(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const fa=(0,AI.K)("authIdTokenMaxAge")||300;let Ga=null;const ua=II=>async LI=>{const eI=LI&&await LI.getIdTokenResult(),AI=eI&&((new Date).getTime()-Date.parse(eI.issuedAtTime))/1e3;if(AI&&AI>fa)return;const XI=null===eI||void 0===eI?void 0:eI.token;Ga!==XI&&(Ga=XI,await fetch(II,{method:XI?"POST":"DELETE",headers:XI?{Authorization:`Bearer ${XI}`}:{}}))};function ya(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,XI.E)();const LI=(0,XI.r)(II,"auth");if(LI.isInitialized())return LI.getImmediate();const eI=ML(II,{popupRedirectResolver:bX,persistence:[jA,pA,dA]}),aI=(0,AI.K)("authTokenSyncURL");if(aI){const II=ua(aI);XA(eI,II,(()=>II(eI.currentUser))),AA(eI,(LI=>II(LI)))}const KI=(0,AI.G)("auth");return KI&&NL(eI,`http://${KI}`),eI}var Ta;Ta="Browser",(0,XI.v)(new SI.i("auth",((II,LI)=>{let{options:eI}=LI;const AI=II.getProvider("app").getImmediate(),XI=II.getProvider("heartbeat"),aI=II.getProvider("app-check-internal"),{apiKey:KI,authDomain:SI}=AI.options;UI(KI&&!KI.includes(":"),"invalid-api-key",{appName:AI.name});const fI={apiKey:KI,authDomain:SI,clientPlatform:Ta,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:zL(Ta)},GI=new nL(AI,XI,aI,fI);return function(II,LI){const eI=(null===LI||void 0===LI?void 0:LI.persistence)||[],AI=(Array.isArray(eI)?eI:[eI]).map(aL);(null===LI||void 0===LI?void 0:LI.errorMap)&&II._updateErrorMap(LI.errorMap),II._initializeWithPersistence(AI,null===LI||void 0===LI?void 0:LI.popupRedirectResolver)}(GI,eI),GI}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((II,LI,eI)=>{II.getProvider("auth-internal").initialize()}))),(0,XI.v)(new SI.i("auth-internal",(II=>(II=>new Sa(II))(DL(II.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,XI.M)(aa,Ka,function(II){switch(II){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(Ta)),(0,XI.M)(aa,Ka,"esm2017")}};Object.freeze(modules);for(const II in modules)Object.freeze(modules[II]);