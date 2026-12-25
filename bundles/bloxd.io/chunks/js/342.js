/*! For license information please see bh5xp.342.098fdb36.chunk.js.LICENSE.txt */
export const id = 342;
export const ids = [342];
export const modules = {
    43960: (tt, rt, Bt) => {
        Bt.r(rt), Bt.d(rt, {
          ActionCodeOperation: () => nt,
          ActionCodeURL: () => Rr,
          AuthCredential: () => ur,
          AuthErrorCodes: () => ft,
          EmailAuthCredential: () => er,
          EmailAuthProvider: () => tB,
          FacebookAuthProvider: () => SB,
          FactorId: () => Yt,
          GithubAuthProvider: () => gB,
          GoogleAuthProvider: () => NB,
          OAuthCredential: () => vr,
          OAuthProvider: () => kB,
          OperationType: () => xt,
          PhoneAuthCredential: () => Gr,
          PhoneAuthProvider: () => kS,
          PhoneMultiFactorGenerator: () => BN,
          ProviderId: () => Dt,
          RecaptchaVerifier: () => Ik,
          SAMLAuthProvider: () => YB,
          SignInMethod: () => dt,
          TotpMultiFactorGenerator: () => kN,
          TotpSecret: () => NN,
          TwitterAuthProvider: () => DB,
          applyActionCode: () => pB,
          beforeAuthStateChanged: () => Nk,
          browserLocalPersistence: () => Xk,
          browserPopupRedirectResolver: () => ES,
          browserSessionPersistence: () => wk,
          checkActionCode: () => aB,
          confirmPasswordReset: () => FB,
          connectAuthEmulator: () => Cr,
          createUserWithEmailAndPassword: () => CB,
          debugErrorMap: () => Mt,
          deleteUser: () => dk,
          fetchSignInMethodsForEmail: () => AB,
          getAdditionalUserInfo: () => rk,
          getAuth: () => UN,
          getIdToken: () => et,
          getIdTokenResult: () => Ht,
          getMultiFactorResolver: () => Uk,
          getRedirectResult: () => jS,
          inMemoryPersistence: () => Yr,
          indexedDBLocalPersistence: () => Tk,
          initializeAuth: () => sr,
          initializeRecaptchaConfig: () => kk,
          isSignInWithEmailLink: () => uB,
          linkWithCredential: () => hB,
          linkWithPhoneNumber: () => Ek,
          linkWithPopup: () => US,
          linkWithRedirect: () => OS,
          multiFactor: () => Wk,
          onAuthStateChanged: () => gk,
          onIdTokenChanged: () => Sk,
          parseActionCodeURL: () => Er,
          prodErrorMap: () => it,
          reauthenticateWithCredential: () => OB,
          reauthenticateWithPhoneNumber: () => tS,
          reauthenticateWithPopup: () => nS,
          reauthenticateWithRedirect: () => hS,
          reload: () => rr,
          sendEmailVerification: () => qB,
          sendPasswordResetEmail: () => yB,
          sendSignInLinkToEmail: () => TB,
          setPersistence: () => Bk,
          signInAnonymously: () => UB,
          signInWithCredential: () => wB,
          signInWithCustomToken: () => jB,
          signInWithEmailAndPassword: () => VB,
          signInWithEmailLink: () => JB,
          signInWithPhoneNumber: () => Rk,
          signInWithPopup: () => xS,
          signInWithRedirect: () => wS,
          signOut: () => Dk,
          unlink: () => fB,
          updateCurrentUser: () => Yk,
          updateEmail: () => oB,
          updatePassword: () => eB,
          updatePhoneNumber: () => BS,
          updateProfile: () => lB,
          useDeviceLanguage: () => Lk,
          verifyBeforeUpdateEmail: () => zB,
          verifyPasswordResetCode: () => sB
        });
        var kt = Bt(43936),
          St = Bt(43923);

        function Nt(tt, rt) {
          var Bt = {};
          for (var kt in tt) Object.prototype.hasOwnProperty.call(tt, kt) && rt.indexOf(kt) < 0 && (Bt[kt] = tt[kt]);
          if (null != tt && "function" === typeof Object.getOwnPropertySymbols) {
            var St = 0;
            for (kt = Object.getOwnPropertySymbols(tt); St < kt.length; St++) rt.indexOf(kt[St]) < 0 && Object.prototype.propertyIsEnumerable.call(tt, kt[St]) && (Bt[kt[St]] = tt[kt[St]])
          }
          return Bt
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var gt = Bt(43945),
          Lt = Bt(43932);
        const Yt = {
            PHONE: "phone",
            TOTP: "totp"
          },
          Dt = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          dt = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          xt = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          nt = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Ut() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Mt = function() {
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
          it = Ut,
          Wt = new kt.f("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          ft = {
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
          Kt = new gt.i("@firebase/auth");

        function Zt(tt) {
          if (Kt.logLevel <= gt.e.ERROR) {
            for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
            Kt.error(`Auth (${St.e}): ${tt}`, ...Bt)
          }
        }

        function Xt(tt) {
          for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
          throw Ot(tt, ...Bt)
        }

        function Qt(tt) {
          for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
          return Ot(tt, ...Bt)
        }

        function wt(tt, rt, Bt) {
          const St = Object.assign(Object.assign({}, it()), {
            [rt]: Bt
          });
          return new kt.f("auth", "Firebase", St).create(rt, {
            appName: tt.name
          })
        }

        function ht(tt, rt, Bt) {
          if (!(rt instanceof Bt)) throw Bt.name !== rt.constructor.name && Xt(tt, "argument-error"), wt(tt, "argument-error", `Type of ${rt.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Ot(tt) {
          for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
          if ("string" !== typeof tt) {
            const rt = Bt[0],
              kt = [...Bt.slice(1)];
            return kt[0] && (kt[0].appName = tt.name), tt._errorFactory.create(rt, ...kt)
          }
          return Wt.create(tt, ...Bt)
        }

        function jt(tt, rt) {
          if (!tt) {
            for (var Bt = arguments.length, kt = new Array(Bt > 2 ? Bt - 2 : 0), St = 2; St < Bt; St++) kt[St - 2] = arguments[St];
            throw Ot(rt, ...kt)
          }
        }

        function Pt(tt) {
          const rt = "INTERNAL ASSERTION FAILED: " + tt;
          throw Zt(rt), new Error(rt)
        }

        function ct(tt, rt) {
          tt || Pt(rt)
        }

        function bt() {
          var tt;
          return "undefined" !== typeof self && (null === (tt = self.location) || void 0 === tt ? void 0 : tt.href) || ""
        }

        function mt() {
          return "http:" === yt() || "https:" === yt()
        }

        function yt() {
          var tt;
          return "undefined" !== typeof self && (null === (tt = self.location) || void 0 === tt ? void 0 : tt.protocol) || null
        }
        class Ft {
          constructor(tt, rt) {
            this.shortDelay = tt, this.longDelay = rt, ct(rt > tt, "Short delay should be less than long delay!"), this.isMobile = (0, kt.cb)() || (0, kt.db)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (mt() || (0, kt.S)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function pt(tt, rt) {
          ct(tt.emulator, "Emulator should always be set here");
          const {
            url: Bt
          } = tt.emulator;
          return rt ? `${Bt}${rt.startsWith("/")?rt.slice(1):rt}` : Bt
        }
        class st {
          static initialize(tt, rt, Bt) {
            this.fetchImpl = tt, rt && (this.headersImpl = rt), Bt && (this.responseImpl = Bt)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Pt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Pt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Pt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Ct = {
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
          Vt = new Ft(3e4, 6e4);

        function Tt(tt, rt) {
          return tt.tenantId && !rt.tenantId ? Object.assign(Object.assign({}, rt), {
            tenantId: tt.tenantId
          }) : rt
        }
        async function ut(tt, rt, Bt, St) {
          return Jt(tt, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Nt = {},
              gt = {};
            St && ("GET" === rt ? gt = St : Nt = {
              body: JSON.stringify(St)
            });
            const Lt = (0, kt.jb)(Object.assign({
                key: tt.config.apiKey
              }, gt)).slice(1),
              Yt = await tt._getAdditionalHeaders();
            return Yt["Content-Type"] = "application/json", tt.languageCode && (Yt["X-Firebase-Locale"] = tt.languageCode), st.fetch()(qt(tt, tt.config.apiHost, Bt, Lt), Object.assign({
              method: rt,
              headers: Yt,
              referrerPolicy: "no-referrer"
            }, Nt))
          }))
        }
        async function Jt(tt, rt, Bt) {
          tt._canInitEmulator = !1;
          const St = Object.assign(Object.assign({}, Ct), rt);
          try {
            const rt = new zt(tt),
              kt = await Promise.race([Bt(), rt.promise]);
            rt.clearNetworkTimeout();
            const Nt = await kt.json();
            if ("needConfirmation" in Nt) throw lt(tt, "account-exists-with-different-credential", Nt);
            if (kt.ok && !("errorMessage" in Nt)) return Nt;
            {
              const rt = kt.ok ? Nt.errorMessage : Nt.error.message,
                [Bt, gt] = rt.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === Bt) throw lt(tt, "credential-already-in-use", Nt);
              if ("EMAIL_EXISTS" === Bt) throw lt(tt, "email-already-in-use", Nt);
              if ("USER_DISABLED" === Bt) throw lt(tt, "user-disabled", Nt);
              const Lt = St[Bt] || Bt.toLowerCase().replace(/[_\s]+/g, "-");
              if (gt) throw wt(tt, Lt, gt);
              Xt(tt, Lt)
            }
          } catch (Nt) {
            if (Nt instanceof kt.h) throw Nt;
            Xt(tt, "network-request-failed", {
              message: String(Nt)
            })
          }
        }
        async function At(tt, rt, Bt, kt) {
          let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Nt = await ut(tt, rt, Bt, kt, St);
          return "mfaPendingCredential" in Nt && Xt(tt, "multi-factor-auth-required", {
            _serverResponse: Nt
          }), Nt
        }

        function qt(tt, rt, Bt, kt) {
          const St = `${rt}${Bt}?${kt}`;
          return tt.config.emulator ? pt(tt.config, St) : `${tt.config.apiScheme}://${St}`
        }
        class zt {
          constructor(tt) {
            this.auth = tt, this.timer = null, this.promise = new Promise(((tt, rt) => {
              this.timer = setTimeout((() => rt(Qt(this.auth, "network-request-failed"))), Vt.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function lt(tt, rt, Bt) {
          const kt = {
            appName: tt.name
          };
          Bt.email && (kt.email = Bt.email), Bt.phoneNumber && (kt.phoneNumber = Bt.phoneNumber);
          const St = Qt(tt, rt, kt);
          return St.customData._tokenResponse = Bt, St
        }

        function ot(tt) {
          if (tt) try {
            const rt = new Date(Number(tt));
            if (!isNaN(rt.getTime())) return rt.toUTCString()
          } catch (rt) {}
        }

        function et(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, kt.M)(tt).getIdToken(rt)
        }
        async function Ht(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const Bt = (0, kt.M)(tt),
            St = await Bt.getIdToken(rt),
            Nt = It(St);
          jt(Nt && Nt.exp && Nt.auth_time && Nt.iat, Bt.auth, "internal-error");
          const gt = "object" === typeof Nt.firebase ? Nt.firebase : void 0,
            Lt = null === gt || void 0 === gt ? void 0 : gt.sign_in_provider;
          return {
            claims: Nt,
            token: St,
            authTime: ot(vt(Nt.auth_time)),
            issuedAtTime: ot(vt(Nt.iat)),
            expirationTime: ot(vt(Nt.exp)),
            signInProvider: Lt || null,
            signInSecondFactor: (null === gt || void 0 === gt ? void 0 : gt.sign_in_second_factor) || null
          }
        }

        function vt(tt) {
          return 1e3 * Number(tt)
        }

        function It(tt) {
          const [rt, Bt, St] = tt.split(".");
          if (void 0 === rt || void 0 === Bt || void 0 === St) return Zt("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const tt = (0, kt.m)(Bt);
            return tt ? JSON.parse(tt) : (Zt("Failed to decode base64 JWT payload"), null)
          } catch (Nt) {
            return Zt("Caught error parsing JWT payload as JSON", null === Nt || void 0 === Nt ? void 0 : Nt.toString()), null
          }
        }
        async function Gt(tt, rt) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return rt;
          try {
            return await rt
          } catch (Bt) {
            throw Bt instanceof kt.h && function(tt) {
              let {
                code: rt
              } = tt;
              return "auth/user-disabled" === rt || "auth/user-token-expired" === rt
            }(Bt) && tt.auth.currentUser === tt && await tt.auth.signOut(), Bt
          }
        }
        class Rt {
          constructor(tt) {
            this.user = tt, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(tt) {
            var rt;
            if (tt) {
              const tt = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), tt
            } {
              this.errorBackoff = 3e4;
              const tt = (null !== (rt = this.user.stsTokenManager.expirationTime) && void 0 !== rt ? rt : 0) - Date.now() - 3e5;
              return Math.max(0, tt)
            }
          }
          schedule() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const rt = this.getInterval(tt);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), rt)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (tt) {
              return void("auth/network-request-failed" === (null === tt || void 0 === tt ? void 0 : tt.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class Et {
          constructor(tt, rt) {
            this.createdAt = tt, this.lastLoginAt = rt, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = ot(this.lastLoginAt), this.creationTime = ot(this.createdAt)
          }
          _copy(tt) {
            this.createdAt = tt.createdAt, this.lastLoginAt = tt.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function tr(tt) {
          var rt;
          const Bt = tt.auth,
            kt = await tt.getIdToken(),
            St = await Gt(tt, async function(tt, rt) {
              return ut(tt, "POST", "/v1/accounts:lookup", rt)
            }(Bt, {
              idToken: kt
            }));
          jt(null === St || void 0 === St ? void 0 : St.users.length, Bt, "internal-error");
          const gt = St.users[0];
          tt._notifyReloadListener(gt);
          const Lt = (null === (rt = gt.providerUserInfo) || void 0 === rt ? void 0 : rt.length) ? gt.providerUserInfo.map((tt => {
            var {
              providerId: rt
            } = tt, Bt = Nt(tt, ["providerId"]);
            return {
              providerId: rt,
              uid: Bt.rawId || "",
              displayName: Bt.displayName || null,
              email: Bt.email || null,
              phoneNumber: Bt.phoneNumber || null,
              photoURL: Bt.photoUrl || null
            }
          })) : [];
          const Yt = (Dt = tt.providerData, dt = Lt, [...Dt.filter((tt => !dt.some((rt => rt.providerId === tt.providerId)))), ...dt]);
          var Dt, dt;
          const xt = tt.isAnonymous,
            nt = !(tt.email && gt.passwordHash) && !(null === Yt || void 0 === Yt ? void 0 : Yt.length),
            Ut = !!xt && nt,
            Mt = {
              uid: gt.localId,
              displayName: gt.displayName || null,
              photoURL: gt.photoUrl || null,
              email: gt.email || null,
              emailVerified: gt.emailVerified || !1,
              phoneNumber: gt.phoneNumber || null,
              tenantId: gt.tenantId || null,
              providerData: Yt,
              metadata: new Et(gt.createdAt, gt.lastLoginAt),
              isAnonymous: Ut
            };
          Object.assign(tt, Mt)
        }
        async function rr(tt) {
          const rt = (0, kt.M)(tt);
          await tr(rt), await rt.auth._persistUserIfCurrent(rt), rt.auth._notifyListenersIfCurrent(rt)
        }
        class Br {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(tt) {
            jt(tt.idToken, "internal-error"), jt("undefined" !== typeof tt.idToken, "internal-error"), jt("undefined" !== typeof tt.refreshToken, "internal-error");
            const rt = "expiresIn" in tt && "undefined" !== typeof tt.expiresIn ? Number(tt.expiresIn) : function(tt) {
              const rt = It(tt);
              return jt(rt, "internal-error"), jt("undefined" !== typeof rt.exp, "internal-error"), jt("undefined" !== typeof rt.iat, "internal-error"), Number(rt.exp) - Number(rt.iat)
            }(tt.idToken);
            this.updateTokensAndExpiration(tt.idToken, tt.refreshToken, rt)
          }
          async getToken(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return jt(!this.accessToken || this.refreshToken, tt, "user-token-expired"), rt || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(tt, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(tt, rt) {
            const {
              accessToken: Bt,
              refreshToken: St,
              expiresIn: Nt
            } = await async function(tt, rt) {
              const Bt = await Jt(tt, {}, (async () => {
                const Bt = (0, kt.jb)({
                    grant_type: "refresh_token",
                    refresh_token: rt
                  }).slice(1),
                  {
                    tokenApiHost: St,
                    apiKey: Nt
                  } = tt.config,
                  gt = qt(tt, St, "/v1/token", `key=${Nt}`),
                  Lt = await tt._getAdditionalHeaders();
                return Lt["Content-Type"] = "application/x-www-form-urlencoded", st.fetch()(gt, {
                  method: "POST",
                  headers: Lt,
                  body: Bt
                })
              }));
              return {
                accessToken: Bt.access_token,
                expiresIn: Bt.expires_in,
                refreshToken: Bt.refresh_token
              }
            }(tt, rt);
            this.updateTokensAndExpiration(Bt, St, Number(Nt))
          }
          updateTokensAndExpiration(tt, rt, Bt) {
            this.refreshToken = rt || null, this.accessToken = tt || null, this.expirationTime = Date.now() + 1e3 * Bt
          }
          static fromJSON(tt, rt) {
            const {
              refreshToken: Bt,
              accessToken: kt,
              expirationTime: St
            } = rt, Nt = new Br;
            return Bt && (jt("string" === typeof Bt, "internal-error", {
              appName: tt
            }), Nt.refreshToken = Bt), kt && (jt("string" === typeof kt, "internal-error", {
              appName: tt
            }), Nt.accessToken = kt), St && (jt("number" === typeof St, "internal-error", {
              appName: tt
            }), Nt.expirationTime = St), Nt
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(tt) {
            this.accessToken = tt.accessToken, this.refreshToken = tt.refreshToken, this.expirationTime = tt.expirationTime
          }
          _clone() {
            return Object.assign(new Br, this.toJSON())
          }
          _performRefresh() {
            return Pt("not implemented")
          }
        }

        function kr(tt, rt) {
          jt("string" === typeof tt || "undefined" === typeof tt, "internal-error", {
            appName: rt
          })
        }
        class Sr {
          constructor(tt) {
            var {
              uid: rt,
              auth: Bt,
              stsTokenManager: kt
            } = tt, St = Nt(tt, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Rt(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = rt, this.auth = Bt, this.stsTokenManager = kt, this.accessToken = kt.accessToken, this.displayName = St.displayName || null, this.email = St.email || null, this.emailVerified = St.emailVerified || !1, this.phoneNumber = St.phoneNumber || null, this.photoURL = St.photoURL || null, this.isAnonymous = St.isAnonymous || !1, this.tenantId = St.tenantId || null, this.providerData = St.providerData ? [...St.providerData] : [], this.metadata = new Et(St.createdAt || void 0, St.lastLoginAt || void 0)
          }
          async getIdToken(tt) {
            const rt = await Gt(this, this.stsTokenManager.getToken(this.auth, tt));
            return jt(rt, this.auth, "internal-error"), this.accessToken !== rt && (this.accessToken = rt, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), rt
          }
          getIdTokenResult(tt) {
            return Ht(this, tt)
          }
          reload() {
            return rr(this)
          }
          _assign(tt) {
            this !== tt && (jt(this.uid === tt.uid, this.auth, "internal-error"), this.displayName = tt.displayName, this.photoURL = tt.photoURL, this.email = tt.email, this.emailVerified = tt.emailVerified, this.phoneNumber = tt.phoneNumber, this.isAnonymous = tt.isAnonymous, this.tenantId = tt.tenantId, this.providerData = tt.providerData.map((tt => Object.assign({}, tt))), this.metadata._copy(tt.metadata), this.stsTokenManager._assign(tt.stsTokenManager))
          }
          _clone(tt) {
            const rt = new Sr(Object.assign(Object.assign({}, this), {
              auth: tt,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return rt.metadata._copy(this.metadata), rt
          }
          _onReload(tt) {
            jt(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = tt, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(tt) {
            this.reloadListener ? this.reloadListener(tt) : this.reloadUserInfo = tt
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Bt = !1;
            tt.idToken && tt.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(tt), Bt = !0), rt && await tr(this), await this.auth._persistUserIfCurrent(this), Bt && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const tt = await this.getIdToken();
            return await Gt(this, async function(tt, rt) {
              return ut(tt, "POST", "/v1/accounts:delete", rt)
            }(this.auth, {
              idToken: tt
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
              providerData: this.providerData.map((tt => Object.assign({}, tt))),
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
          static _fromJSON(tt, rt) {
            var Bt, kt, St, Nt, gt, Lt, Yt, Dt;
            const dt = null !== (Bt = rt.displayName) && void 0 !== Bt ? Bt : void 0,
              xt = null !== (kt = rt.email) && void 0 !== kt ? kt : void 0,
              nt = null !== (St = rt.phoneNumber) && void 0 !== St ? St : void 0,
              Ut = null !== (Nt = rt.photoURL) && void 0 !== Nt ? Nt : void 0,
              Mt = null !== (gt = rt.tenantId) && void 0 !== gt ? gt : void 0,
              it = null !== (Lt = rt._redirectEventId) && void 0 !== Lt ? Lt : void 0,
              Wt = null !== (Yt = rt.createdAt) && void 0 !== Yt ? Yt : void 0,
              ft = null !== (Dt = rt.lastLoginAt) && void 0 !== Dt ? Dt : void 0,
              {
                uid: Kt,
                emailVerified: Zt,
                isAnonymous: Xt,
                providerData: Qt,
                stsTokenManager: wt
              } = rt;
            jt(Kt && wt, tt, "internal-error");
            const ht = Br.fromJSON(this.name, wt);
            jt("string" === typeof Kt, tt, "internal-error"), kr(dt, tt.name), kr(xt, tt.name), jt("boolean" === typeof Zt, tt, "internal-error"), jt("boolean" === typeof Xt, tt, "internal-error"), kr(nt, tt.name), kr(Ut, tt.name), kr(Mt, tt.name), kr(it, tt.name), kr(Wt, tt.name), kr(ft, tt.name);
            const Ot = new Sr({
              uid: Kt,
              auth: tt,
              email: xt,
              emailVerified: Zt,
              displayName: dt,
              isAnonymous: Xt,
              photoURL: Ut,
              phoneNumber: nt,
              tenantId: Mt,
              stsTokenManager: ht,
              createdAt: Wt,
              lastLoginAt: ft
            });
            return Qt && Array.isArray(Qt) && (Ot.providerData = Qt.map((tt => Object.assign({}, tt)))), it && (Ot._redirectEventId = it), Ot
          }
          static async _fromIdTokenResponse(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const kt = new Br;
            kt.updateFromServerResponse(rt);
            const St = new Sr({
              uid: rt.localId,
              auth: tt,
              stsTokenManager: kt,
              isAnonymous: Bt
            });
            return await tr(St), St
          }
        }
        const Nr = new Map;

        function gr(tt) {
          ct(tt instanceof Function, "Expected a class definition");
          let rt = Nr.get(tt);
          return rt ? (ct(rt instanceof tt, "Instance stored in cache mismatched with class"), rt) : (rt = new tt, Nr.set(tt, rt), rt)
        }
        class Lr {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(tt, rt) {
            this.storage[tt] = rt
          }
          async _get(tt) {
            const rt = this.storage[tt];
            return void 0 === rt ? null : rt
          }
          async _remove(tt) {
            delete this.storage[tt]
          }
          _addListener(tt, rt) {}
          _removeListener(tt, rt) {}
        }
        Lr.type = "NONE";
        const Yr = Lr;

        function Dr(tt, rt, Bt) {
          return `firebase:${tt}:${rt}:${Bt}`
        }
        class dr {
          constructor(tt, rt, Bt) {
            this.persistence = tt, this.auth = rt, this.userKey = Bt;
            const {
              config: kt,
              name: St
            } = this.auth;
            this.fullUserKey = Dr(this.userKey, kt.apiKey, St), this.fullPersistenceKey = Dr("persistence", kt.apiKey, St), this.boundEventHandler = rt._onStorageEvent.bind(rt), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(tt) {
            return this.persistence._set(this.fullUserKey, tt.toJSON())
          }
          async getCurrentUser() {
            const tt = await this.persistence._get(this.fullUserKey);
            return tt ? Sr._fromJSON(this.auth, tt) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(tt) {
            if (this.persistence === tt) return;
            const rt = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = tt, rt ? this.setCurrentUser(rt) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!rt.length) return new dr(gr(Yr), tt, Bt);
            const kt = (await Promise.all(rt.map((async tt => {
              if (await tt._isAvailable()) return tt
            })))).filter((tt => tt));
            let St = kt[0] || gr(Yr);
            const Nt = Dr(Bt, tt.config.apiKey, tt.name);
            let gt = null;
            for (const Dt of rt) try {
              const rt = await Dt._get(Nt);
              if (rt) {
                const Bt = Sr._fromJSON(tt, rt);
                Dt !== St && (gt = Bt), St = Dt;
                break
              }
            } catch (Yt) {}
            const Lt = kt.filter((tt => tt._shouldAllowMigration));
            return St._shouldAllowMigration && Lt.length ? (St = Lt[0], gt && await St._set(Nt, gt.toJSON()), await Promise.all(rt.map((async tt => {
              if (tt !== St) try {
                await tt._remove(Nt)
              } catch (Yt) {}
            }))), new dr(St, tt, Bt)) : new dr(St, tt, Bt)
          }
        }

        function xr(tt) {
          const rt = tt.toLowerCase();
          if (rt.includes("opera/") || rt.includes("opr/") || rt.includes("opios/")) return "Opera";
          if (ir(rt)) return "IEMobile";
          if (rt.includes("msie") || rt.includes("trident/")) return "IE";
          if (rt.includes("edge/")) return "Edge";
          if (nr(rt)) return "Firefox";
          if (rt.includes("silk/")) return "Silk";
          if (fr(rt)) return "Blackberry";
          if (Kr(rt)) return "Webos";
          if (Ur(rt)) return "Safari";
          if ((rt.includes("chrome/") || Mr(rt)) && !rt.includes("edge/")) return "Chrome";
          if (Wr(rt)) return "Android";
          {
            const rt = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              Bt = tt.match(rt);
            if (2 === (null === Bt || void 0 === Bt ? void 0 : Bt.length)) return Bt[1]
          }
          return "Other"
        }

        function nr() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kt.O)();
          return /firefox\//i.test(tt)
        }

        function Ur() {
          const tt = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kt.O)()).toLowerCase();
          return tt.includes("safari/") && !tt.includes("chrome/") && !tt.includes("crios/") && !tt.includes("android")
        }

        function Mr() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kt.O)();
          return /crios\//i.test(tt)
        }

        function ir() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kt.O)();
          return /iemobile/i.test(tt)
        }

        function Wr() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kt.O)();
          return /android/i.test(tt)
        }

        function fr() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kt.O)();
          return /blackberry/i.test(tt)
        }

        function Kr() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kt.O)();
          return /webos/i.test(tt)
        }

        function Zr() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kt.O)();
          return /iphone|ipad|ipod/i.test(tt) || /macintosh/i.test(tt) && /mobile/i.test(tt)
        }

        function Xr() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kt.O)();
          return Zr(tt) || Wr(tt) || Kr(tt) || fr(tt) || /windows phone/i.test(tt) || ir(tt)
        }

        function Qr(tt) {
          let rt, Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (tt) {
            case "Browser":
              rt = xr((0, kt.O)());
              break;
            case "Worker":
              rt = `${xr((0,kt.O)())}-${tt}`;
              break;
            default:
              rt = tt
          }
          const Nt = Bt.length ? Bt.join(",") : "FirebaseCore-web";
          return `${rt}/JsCore/${St.e}/${Nt}`
        }
        async function wr(tt, rt) {
          return ut(tt, "GET", "/v2/recaptchaConfig", Tt(tt, rt))
        }

        function hr(tt) {
          return void 0 !== tt && void 0 !== tt.getResponse
        }

        function Or(tt) {
          return void 0 !== tt && void 0 !== tt.enterprise
        }
        class jr {
          constructor(tt) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === tt.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = tt.recaptchaKey.split("/")[3], this.emailPasswordEnabled = tt.recaptchaEnforcementState.some((tt => "EMAIL_PASSWORD_PROVIDER" === tt.provider && "OFF" !== tt.enforcementState))
          }
        }

        function Pr(tt) {
          return new Promise(((rt, Bt) => {
            const kt = document.createElement("script");
            kt.setAttribute("src", tt), kt.onload = rt, kt.onerror = tt => {
                const rt = Qt("internal-error");
                rt.customData = tt, Bt(rt)
              }, kt.type = "text/javascript", kt.charset = "UTF-8",
              function() {
                var tt, rt;
                return null !== (rt = null === (tt = document.getElementsByTagName("head")) || void 0 === tt ? void 0 : tt[0]) && void 0 !== rt ? rt : document
              }().appendChild(kt)
          }))
        }

        function cr(tt) {
          return `__${tt}${Math.floor(1e6*Math.random())}`
        }
        class br {
          constructor(tt) {
            this.type = "recaptcha-enterprise", this.auth = pr(tt)
          }
          async verify() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function Bt(rt, Bt, kt) {
              const St = window.grecaptcha;
              Or(St) ? St.enterprise.ready((() => {
                St.enterprise.execute(rt, {
                  action: tt
                }).then((tt => {
                  Bt(tt)
                })).catch((() => {
                  Bt("NO_RECAPTCHA")
                }))
              })) : kt(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((tt, kt) => {
              (async function(tt) {
                if (!rt) {
                  if (null == tt.tenantId && null != tt._agentRecaptchaConfig) return tt._agentRecaptchaConfig.siteKey;
                  if (null != tt.tenantId && void 0 !== tt._tenantRecaptchaConfigs[tt.tenantId]) return tt._tenantRecaptchaConfigs[tt.tenantId].siteKey
                }
                return new Promise((async (rt, Bt) => {
                  wr(tt, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((kt => {
                    if (void 0 !== kt.recaptchaKey) {
                      const Bt = new jr(kt);
                      return null == tt.tenantId ? tt._agentRecaptchaConfig = Bt : tt._tenantRecaptchaConfigs[tt.tenantId] = Bt, rt(Bt.siteKey)
                    }
                    Bt(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((tt => {
                    Bt(tt)
                  }))
                }))
              })(this.auth).then((St => {
                if (!rt && Or(window.grecaptcha)) Bt(St, tt, kt);
                else {
                  if ("undefined" === typeof window) return void kt(new Error("RecaptchaVerifier is only supported in browser"));
                  Pr("https://www.google.com/recaptcha/enterprise.js?render=" + St).then((() => {
                    Bt(St, tt, kt)
                  })).catch((tt => {
                    kt(tt)
                  }))
                }
              })).catch((tt => {
                kt(tt)
              }))
            }))
          }
        }
        async function mr(tt, rt, Bt) {
          let kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const St = new br(tt);
          let Nt;
          try {
            Nt = await St.verify(Bt)
          } catch (Lt) {
            Nt = await St.verify(Bt, !0)
          }
          const gt = Object.assign({}, rt);
          return kt ? Object.assign(gt, {
            captchaResp: Nt
          }) : Object.assign(gt, {
            captchaResponse: Nt
          }), Object.assign(gt, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(gt, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), gt
        }
        class yr {
          constructor(tt) {
            this.auth = tt, this.queue = []
          }
          pushCallback(tt, rt) {
            const Bt = rt => new Promise(((Bt, kt) => {
              try {
                Bt(tt(rt))
              } catch (St) {
                kt(St)
              }
            }));
            Bt.onAbort = rt, this.queue.push(Bt);
            const kt = this.queue.length - 1;
            return () => {
              this.queue[kt] = () => Promise.resolve()
            }
          }
          async runMiddleware(tt) {
            if (this.auth.currentUser === tt) return;
            const rt = [];
            try {
              for (const Bt of this.queue) await Bt(tt), Bt.onAbort && rt.push(Bt.onAbort)
            } catch (Bt) {
              rt.reverse();
              for (const tt of rt) try {
                tt()
              } catch (kt) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === Bt || void 0 === Bt ? void 0 : Bt.message
              })
            }
          }
        }
        class Fr {
          constructor(tt, rt, Bt, kt) {
            this.app = tt, this.heartbeatServiceProvider = rt, this.appCheckServiceProvider = Bt, this.config = kt, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new ar(this), this.idTokenSubscription = new ar(this), this.beforeStateQueue = new yr(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Wt, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = tt.name, this.clientVersion = kt.sdkClientVersion
          }
          _initializeWithPersistence(tt, rt) {
            return rt && (this._popupRedirectResolver = gr(rt)), this._initializationPromise = this.queue((async () => {
              var Bt, kt;
              if (!this._deleted && (this.persistenceManager = await dr.create(this, tt), !this._deleted)) {
                if (null === (Bt = this._popupRedirectResolver) || void 0 === Bt ? void 0 : Bt._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (St) {}
                await this.initializeCurrentUser(rt), this.lastNotifiedUid = (null === (kt = this.currentUser) || void 0 === kt ? void 0 : kt.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const tt = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || tt ? this.currentUser && tt && this.currentUser.uid === tt.uid ? (this._currentUser._assign(tt), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(tt, !0) : void 0
          }
          async initializeCurrentUser(tt) {
            var rt;
            const Bt = await this.assertedPersistence.getCurrentUser();
            let kt = Bt,
              St = !1;
            if (tt && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const Bt = null === (rt = this.redirectUser) || void 0 === rt ? void 0 : rt._redirectEventId,
                Nt = null === kt || void 0 === kt ? void 0 : kt._redirectEventId,
                gt = await this.tryRedirectSignIn(tt);
              Bt && Bt !== Nt || !(null === gt || void 0 === gt ? void 0 : gt.user) || (kt = gt.user, St = !0)
            }
            if (!kt) return this.directlySetCurrentUser(null);
            if (!kt._redirectEventId) {
              if (St) try {
                await this.beforeStateQueue.runMiddleware(kt)
              } catch (Nt) {
                kt = Bt, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Nt)))
              }
              return kt ? this.reloadAndSetCurrentUserOrClear(kt) : this.directlySetCurrentUser(null)
            }
            return jt(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === kt._redirectEventId ? this.directlySetCurrentUser(kt) : this.reloadAndSetCurrentUserOrClear(kt)
          }
          async tryRedirectSignIn(tt) {
            let rt = null;
            try {
              rt = await this._popupRedirectResolver._completeRedirectFn(this, tt, !0)
            } catch (Bt) {
              await this._setRedirectUser(null)
            }
            return rt
          }
          async reloadAndSetCurrentUserOrClear(tt) {
            try {
              await tr(tt)
            } catch (rt) {
              if ("auth/network-request-failed" !== (null === rt || void 0 === rt ? void 0 : rt.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(tt)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const tt = navigator;
              return tt.languages && tt.languages[0] || tt.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(tt) {
            const rt = tt ? (0, kt.M)(tt) : null;
            return rt && jt(rt.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(rt && rt._clone(this))
          }
          async _updateCurrentUser(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return tt && jt(this.tenantId === tt.tenantId, this, "tenant-id-mismatch"), rt || await this.beforeStateQueue.runMiddleware(tt), this.queue((async () => {
              await this.directlySetCurrentUser(tt), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(tt) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(gr(tt))
            }))
          }
          async initializeRecaptchaConfig() {
            const tt = await wr(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              rt = new jr(tt);
            if (null == this.tenantId ? this._agentRecaptchaConfig = rt : this._tenantRecaptchaConfigs[this.tenantId] = rt, rt.emailPasswordEnabled) {
              new br(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(tt) {
            this._errorFactory = new kt.f("auth", "Firebase", tt())
          }
          onAuthStateChanged(tt, rt, Bt) {
            return this.registerStateListener(this.authStateSubscription, tt, rt, Bt)
          }
          beforeAuthStateChanged(tt, rt) {
            return this.beforeStateQueue.pushCallback(tt, rt)
          }
          onIdTokenChanged(tt, rt, Bt) {
            return this.registerStateListener(this.idTokenSubscription, tt, rt, Bt)
          }
          toJSON() {
            var tt;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (tt = this._currentUser) || void 0 === tt ? void 0 : tt.toJSON()
            }
          }
          async _setRedirectUser(tt, rt) {
            const Bt = await this.getOrInitRedirectPersistenceManager(rt);
            return null === tt ? Bt.removeCurrentUser() : Bt.setCurrentUser(tt)
          }
          async getOrInitRedirectPersistenceManager(tt) {
            if (!this.redirectPersistenceManager) {
              const rt = tt && gr(tt) || this._popupRedirectResolver;
              jt(rt, this, "argument-error"), this.redirectPersistenceManager = await dr.create(this, [gr(rt._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(tt) {
            var rt, Bt;
            return this._isInitialized && await this.queue((async () => {})), (null === (rt = this._currentUser) || void 0 === rt ? void 0 : rt._redirectEventId) === tt ? this._currentUser : (null === (Bt = this.redirectUser) || void 0 === Bt ? void 0 : Bt._redirectEventId) === tt ? this.redirectUser : null
          }
          async _persistUserIfCurrent(tt) {
            if (tt === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(tt)))
          }
          _notifyListenersIfCurrent(tt) {
            tt === this.currentUser && this.notifyAuthListeners()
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
            var tt, rt;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const Bt = null !== (rt = null === (tt = this.currentUser) || void 0 === tt ? void 0 : tt.uid) && void 0 !== rt ? rt : null;
            this.lastNotifiedUid !== Bt && (this.lastNotifiedUid = Bt, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(tt, rt, Bt, kt) {
            if (this._deleted) return () => {};
            const St = "function" === typeof rt ? rt : rt.next.bind(rt),
              Nt = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return jt(Nt, this, "internal-error"), Nt.then((() => St(this.currentUser))), "function" === typeof rt ? tt.addObserver(rt, Bt, kt) : tt.addObserver(rt)
          }
          async directlySetCurrentUser(tt) {
            this.currentUser && this.currentUser !== tt && this._currentUser._stopProactiveRefresh(), tt && this.isProactiveRefreshEnabled && tt._startProactiveRefresh(), this.currentUser = tt, tt ? await this.assertedPersistence.setCurrentUser(tt) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(tt) {
            return this.operations = this.operations.then(tt, tt), this.operations
          }
          get assertedPersistence() {
            return jt(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(tt) {
            tt && !this.frameworks.includes(tt) && (this.frameworks.push(tt), this.frameworks.sort(), this.clientVersion = Qr(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var tt;
            const rt = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (rt["X-Firebase-gmpid"] = this.app.options.appId);
            const Bt = await (null === (tt = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === tt ? void 0 : tt.getHeartbeatsHeader());
            Bt && (rt["X-Firebase-Client"] = Bt);
            const kt = await this._getAppCheckToken();
            return kt && (rt["X-Firebase-AppCheck"] = kt), rt
          }
          async _getAppCheckToken() {
            var tt;
            const rt = await (null === (tt = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === tt ? void 0 : tt.getToken());
            return (null === rt || void 0 === rt ? void 0 : rt.error) && function(tt) {
              if (Kt.logLevel <= gt.e.WARN) {
                for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
                Kt.warn(`Auth (${St.e}): ${tt}`, ...Bt)
              }
            }(`Error while retrieving App Check token: ${rt.error}`), null === rt || void 0 === rt ? void 0 : rt.token
          }
        }

        function pr(tt) {
          return (0, kt.M)(tt)
        }
        class ar {
          constructor(tt) {
            this.auth = tt, this.observer = null, this.addObserver = (0, kt.x)((tt => this.observer = tt))
          }
          get next() {
            return jt(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function sr(tt, rt) {
          const Bt = (0, St.z)(tt, "auth");
          if (Bt.isInitialized()) {
            const tt = Bt.getImmediate(),
              St = Bt.getOptions();
            if ((0, kt.A)(St, null !== rt && void 0 !== rt ? rt : {})) return tt;
            Xt(tt, "already-initialized")
          }
          return Bt.initialize({
            options: rt
          })
        }

        function Cr(tt, rt, Bt) {
          const kt = pr(tt);
          jt(kt._canInitEmulator, kt, "emulator-config-failed"), jt(/^https?:\/\//.test(rt), kt, "invalid-emulator-scheme");
          const St = !!(null === Bt || void 0 === Bt ? void 0 : Bt.disableWarnings),
            Nt = Vr(rt),
            {
              host: gt,
              port: Lt
            } = function(tt) {
              const rt = Vr(tt),
                Bt = /(\/\/)?([^?#/]+)/.exec(tt.substr(rt.length));
              if (!Bt) return {
                host: "",
                port: null
              };
              const kt = Bt[2].split("@").pop() || "",
                St = /^(\[[^\]]+\])(:|$)/.exec(kt);
              if (St) {
                const tt = St[1];
                return {
                  host: tt,
                  port: Tr(kt.substr(tt.length + 1))
                }
              } {
                const [tt, rt] = kt.split(":");
                return {
                  host: tt,
                  port: Tr(rt)
                }
              }
            }(rt),
            Yt = null === Lt ? "" : `:${Lt}`;
          kt.config.emulator = {
            url: `${Nt}//${gt}${Yt}/`
          }, kt.settings.appVerificationDisabledForTesting = !0, kt.emulatorConfig = Object.freeze({
            host: gt,
            port: Lt,
            protocol: Nt.replace(":", ""),
            options: Object.freeze({
              disableWarnings: St
            })
          }), St || function() {
            function tt() {
              const tt = document.createElement("p"),
                rt = tt.style;
              tt.innerText = "Running in emulator mode. Do not use with production credentials.", rt.position = "fixed", rt.width = "100%", rt.backgroundColor = "#ffffff", rt.border = ".1em solid #000000", rt.color = "#b50000", rt.bottom = "0px", rt.left = "0px", rt.margin = "0px", rt.zIndex = "10000", rt.textAlign = "center", tt.classList.add("firebase-emulator-warning"), document.body.appendChild(tt)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", tt) : tt())
          }()
        }

        function Vr(tt) {
          const rt = tt.indexOf(":");
          return rt < 0 ? "" : tt.substr(0, rt + 1)
        }

        function Tr(tt) {
          if (!tt) return null;
          const rt = Number(tt);
          return isNaN(rt) ? null : rt
        }
        class ur {
          constructor(tt, rt) {
            this.providerId = tt, this.signInMethod = rt
          }
          toJSON() {
            return Pt("not implemented")
          }
          _getIdTokenResponse(tt) {
            return Pt("not implemented")
          }
          _linkToIdToken(tt, rt) {
            return Pt("not implemented")
          }
          _getReauthenticationResolver(tt) {
            return Pt("not implemented")
          }
        }
        async function Jr(tt, rt) {
          return ut(tt, "POST", "/v1/accounts:resetPassword", Tt(tt, rt))
        }
        async function Ar(tt, rt) {
          return ut(tt, "POST", "/v1/accounts:update", rt)
        }
        async function qr(tt, rt) {
          return At(tt, "POST", "/v1/accounts:signInWithPassword", Tt(tt, rt))
        }
        async function zr(tt, rt) {
          return ut(tt, "POST", "/v1/accounts:sendOobCode", Tt(tt, rt))
        }
        async function lr(tt, rt) {
          return zr(tt, rt)
        }
        async function or(tt, rt) {
          return zr(tt, rt)
        }
        class er extends ur {
          constructor(tt, rt, Bt) {
            let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", Bt), this._email = tt, this._password = rt, this._tenantId = kt
          }
          static _fromEmailAndPassword(tt, rt) {
            return new er(tt, rt, "password")
          }
          static _fromEmailAndCode(tt, rt) {
            return new er(tt, rt, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(tt) {
            const rt = "string" === typeof tt ? JSON.parse(tt) : tt;
            if ((null === rt || void 0 === rt ? void 0 : rt.email) && (null === rt || void 0 === rt ? void 0 : rt.password)) {
              if ("password" === rt.signInMethod) return this._fromEmailAndPassword(rt.email, rt.password);
              if ("emailLink" === rt.signInMethod) return this._fromEmailAndCode(rt.email, rt.password, rt.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(tt) {
            var rt;
            switch (this.signInMethod) {
              case "password":
                const Bt = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (rt = tt._getRecaptchaConfig()) || void 0 === rt ? void 0 : rt.emailPasswordEnabled) {
                  const rt = await mr(tt, Bt, "signInWithPassword");
                  return qr(tt, rt)
                }
                return qr(tt, Bt).catch((async rt => {
                  if ("auth/missing-recaptcha-token" === rt.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const rt = await mr(tt, Bt, "signInWithPassword");
                    return qr(tt, rt)
                  }
                  return Promise.reject(rt)
                }));
              case "emailLink":
                return async function(tt, rt) {
                  return At(tt, "POST", "/v1/accounts:signInWithEmailLink", Tt(tt, rt))
                }(tt, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Xt(tt, "internal-error")
            }
          }
          async _linkToIdToken(tt, rt) {
            switch (this.signInMethod) {
              case "password":
                return Ar(tt, {
                  idToken: rt,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(tt, rt) {
                  return At(tt, "POST", "/v1/accounts:signInWithEmailLink", Tt(tt, rt))
                }(tt, {
                  idToken: rt,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Xt(tt, "internal-error")
            }
          }
          _getReauthenticationResolver(tt) {
            return this._getIdTokenResponse(tt)
          }
        }
        async function Hr(tt, rt) {
          return At(tt, "POST", "/v1/accounts:signInWithIdp", Tt(tt, rt))
        }
        class vr extends ur {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(tt) {
            const rt = new vr(tt.providerId, tt.signInMethod);
            return tt.idToken || tt.accessToken ? (tt.idToken && (rt.idToken = tt.idToken), tt.accessToken && (rt.accessToken = tt.accessToken), tt.nonce && !tt.pendingToken && (rt.nonce = tt.nonce), tt.pendingToken && (rt.pendingToken = tt.pendingToken)) : tt.oauthToken && tt.oauthTokenSecret ? (rt.accessToken = tt.oauthToken, rt.secret = tt.oauthTokenSecret) : Xt("argument-error"), rt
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
          static fromJSON(tt) {
            const rt = "string" === typeof tt ? JSON.parse(tt) : tt,
              {
                providerId: Bt,
                signInMethod: kt
              } = rt,
              St = Nt(rt, ["providerId", "signInMethod"]);
            if (!Bt || !kt) return null;
            const gt = new vr(Bt, kt);
            return gt.idToken = St.idToken || void 0, gt.accessToken = St.accessToken || void 0, gt.secret = St.secret, gt.nonce = St.nonce, gt.pendingToken = St.pendingToken || null, gt
          }
          _getIdTokenResponse(tt) {
            return Hr(tt, this.buildRequest())
          }
          _linkToIdToken(tt, rt) {
            const Bt = this.buildRequest();
            return Bt.idToken = rt, Hr(tt, Bt)
          }
          _getReauthenticationResolver(tt) {
            const rt = this.buildRequest();
            return rt.autoCreate = !1, Hr(tt, rt)
          }
          buildRequest() {
            const tt = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) tt.pendingToken = this.pendingToken;
            else {
              const rt = {};
              this.idToken && (rt.id_token = this.idToken), this.accessToken && (rt.access_token = this.accessToken), this.secret && (rt.oauth_token_secret = this.secret), rt.providerId = this.providerId, this.nonce && !this.pendingToken && (rt.nonce = this.nonce), tt.postBody = (0, kt.jb)(rt)
            }
            return tt
          }
        }
        const Ir = {
          USER_NOT_FOUND: "user-not-found"
        };
        class Gr extends ur {
          constructor(tt) {
            super("phone", "phone"), this.params = tt
          }
          static _fromVerification(tt, rt) {
            return new Gr({
              verificationId: tt,
              verificationCode: rt
            })
          }
          static _fromTokenResponse(tt, rt) {
            return new Gr({
              phoneNumber: tt,
              temporaryProof: rt
            })
          }
          _getIdTokenResponse(tt) {
            return async function(tt, rt) {
              return At(tt, "POST", "/v1/accounts:signInWithPhoneNumber", Tt(tt, rt))
            }(tt, this._makeVerificationRequest())
          }
          _linkToIdToken(tt, rt) {
            return async function(tt, rt) {
              const Bt = await At(tt, "POST", "/v1/accounts:signInWithPhoneNumber", Tt(tt, rt));
              if (Bt.temporaryProof) throw lt(tt, "account-exists-with-different-credential", Bt);
              return Bt
            }(tt, Object.assign({
              idToken: rt
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(tt) {
            return async function(tt, rt) {
              return At(tt, "POST", "/v1/accounts:signInWithPhoneNumber", Tt(tt, Object.assign(Object.assign({}, rt), {
                operation: "REAUTH"
              })), Ir)
            }(tt, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: tt,
              phoneNumber: rt,
              verificationId: Bt,
              verificationCode: kt
            } = this.params;
            return tt && rt ? {
              temporaryProof: tt,
              phoneNumber: rt
            } : {
              sessionInfo: Bt,
              code: kt
            }
          }
          toJSON() {
            const tt = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (tt.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (tt.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (tt.verificationCode = this.params.verificationCode), this.params.verificationId && (tt.verificationId = this.params.verificationId), tt
          }
          static fromJSON(tt) {
            "string" === typeof tt && (tt = JSON.parse(tt));
            const {
              verificationId: rt,
              verificationCode: Bt,
              phoneNumber: kt,
              temporaryProof: St
            } = tt;
            return Bt || rt || kt || St ? new Gr({
              verificationId: rt,
              verificationCode: Bt,
              phoneNumber: kt,
              temporaryProof: St
            }) : null
          }
        }
        class Rr {
          constructor(tt) {
            var rt, Bt, St, Nt, gt, Lt;
            const Yt = (0, kt.hb)((0, kt.C)(tt)),
              Dt = null !== (rt = Yt.apiKey) && void 0 !== rt ? rt : null,
              dt = null !== (Bt = Yt.oobCode) && void 0 !== Bt ? Bt : null,
              xt = function(tt) {
                switch (tt) {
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
              }(null !== (St = Yt.mode) && void 0 !== St ? St : null);
            jt(Dt && dt && xt, "argument-error"), this.apiKey = Dt, this.operation = xt, this.code = dt, this.continueUrl = null !== (Nt = Yt.continueUrl) && void 0 !== Nt ? Nt : null, this.languageCode = null !== (gt = Yt.languageCode) && void 0 !== gt ? gt : null, this.tenantId = null !== (Lt = Yt.tenantId) && void 0 !== Lt ? Lt : null
          }
          static parseLink(tt) {
            const rt = function(tt) {
              const rt = (0, kt.hb)((0, kt.C)(tt)).link,
                Bt = rt ? (0, kt.hb)((0, kt.C)(rt)).deep_link_id : null,
                St = (0, kt.hb)((0, kt.C)(tt)).deep_link_id;
              return (St ? (0, kt.hb)((0, kt.C)(St)).link : null) || St || Bt || rt || tt
            }(tt);
            try {
              return new Rr(rt)
            } catch (Bt) {
              return null
            }
          }
        }

        function Er(tt) {
          return Rr.parseLink(tt)
        }
        class tB {
          constructor() {
            this.providerId = tB.PROVIDER_ID
          }
          static credential(tt, rt) {
            return er._fromEmailAndPassword(tt, rt)
          }
          static credentialWithLink(tt, rt) {
            const Bt = Rr.parseLink(rt);
            return jt(Bt, "argument-error"), er._fromEmailAndCode(tt, Bt.code, Bt.tenantId)
          }
        }
        tB.PROVIDER_ID = "password", tB.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", tB.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class rB {
          constructor(tt) {
            this.providerId = tt, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(tt) {
            this.defaultLanguageCode = tt
          }
          setCustomParameters(tt) {
            return this.customParameters = tt, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class BB extends rB {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(tt) {
            return this.scopes.includes(tt) || this.scopes.push(tt), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class kB extends BB {
          static credentialFromJSON(tt) {
            const rt = "string" === typeof tt ? JSON.parse(tt) : tt;
            return jt("providerId" in rt && "signInMethod" in rt, "argument-error"), vr._fromParams(rt)
          }
          credential(tt) {
            return this._credential(Object.assign(Object.assign({}, tt), {
              nonce: tt.rawNonce
            }))
          }
          _credential(tt) {
            return jt(tt.idToken || tt.accessToken, "argument-error"), vr._fromParams(Object.assign(Object.assign({}, tt), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(tt) {
            return kB.oauthCredentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return kB.oauthCredentialFromTaggedObject(tt.customData || {})
          }
          static oauthCredentialFromTaggedObject(tt) {
            let {
              _tokenResponse: rt
            } = tt;
            if (!rt) return null;
            const {
              oauthIdToken: Bt,
              oauthAccessToken: kt,
              oauthTokenSecret: St,
              pendingToken: Nt,
              nonce: gt,
              providerId: Lt
            } = rt;
            if (!kt && !St && !Bt && !Nt) return null;
            if (!Lt) return null;
            try {
              return new kB(Lt)._credential({
                idToken: Bt,
                accessToken: kt,
                nonce: gt,
                pendingToken: Nt
              })
            } catch (Yt) {
              return null
            }
          }
        }
        class SB extends BB {
          constructor() {
            super("facebook.com")
          }
          static credential(tt) {
            return vr._fromParams({
              providerId: SB.PROVIDER_ID,
              signInMethod: SB.FACEBOOK_SIGN_IN_METHOD,
              accessToken: tt
            })
          }
          static credentialFromResult(tt) {
            return SB.credentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return SB.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: rt
            } = tt;
            if (!rt || !("oauthAccessToken" in rt)) return null;
            if (!rt.oauthAccessToken) return null;
            try {
              return SB.credential(rt.oauthAccessToken)
            } catch (Bt) {
              return null
            }
          }
        }
        SB.FACEBOOK_SIGN_IN_METHOD = "facebook.com", SB.PROVIDER_ID = "facebook.com";
        class NB extends BB {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(tt, rt) {
            return vr._fromParams({
              providerId: NB.PROVIDER_ID,
              signInMethod: NB.GOOGLE_SIGN_IN_METHOD,
              idToken: tt,
              accessToken: rt
            })
          }
          static credentialFromResult(tt) {
            return NB.credentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return NB.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: rt
            } = tt;
            if (!rt) return null;
            const {
              oauthIdToken: Bt,
              oauthAccessToken: kt
            } = rt;
            if (!Bt && !kt) return null;
            try {
              return NB.credential(Bt, kt)
            } catch (St) {
              return null
            }
          }
        }
        NB.GOOGLE_SIGN_IN_METHOD = "google.com", NB.PROVIDER_ID = "google.com";
        class gB extends BB {
          constructor() {
            super("github.com")
          }
          static credential(tt) {
            return vr._fromParams({
              providerId: gB.PROVIDER_ID,
              signInMethod: gB.GITHUB_SIGN_IN_METHOD,
              accessToken: tt
            })
          }
          static credentialFromResult(tt) {
            return gB.credentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return gB.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: rt
            } = tt;
            if (!rt || !("oauthAccessToken" in rt)) return null;
            if (!rt.oauthAccessToken) return null;
            try {
              return gB.credential(rt.oauthAccessToken)
            } catch (Bt) {
              return null
            }
          }
        }
        gB.GITHUB_SIGN_IN_METHOD = "github.com", gB.PROVIDER_ID = "github.com";
        class LB extends ur {
          constructor(tt, rt) {
            super(tt, tt), this.pendingToken = rt
          }
          _getIdTokenResponse(tt) {
            return Hr(tt, this.buildRequest())
          }
          _linkToIdToken(tt, rt) {
            const Bt = this.buildRequest();
            return Bt.idToken = rt, Hr(tt, Bt)
          }
          _getReauthenticationResolver(tt) {
            const rt = this.buildRequest();
            return rt.autoCreate = !1, Hr(tt, rt)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(tt) {
            const rt = "string" === typeof tt ? JSON.parse(tt) : tt,
              {
                providerId: Bt,
                signInMethod: kt,
                pendingToken: St
              } = rt;
            return Bt && kt && St && Bt === kt ? new LB(Bt, St) : null
          }
          static _create(tt, rt) {
            return new LB(tt, rt)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class YB extends rB {
          constructor(tt) {
            jt(tt.startsWith("saml."), "argument-error"), super(tt)
          }
          static credentialFromResult(tt) {
            return YB.samlCredentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return YB.samlCredentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromJSON(tt) {
            const rt = LB.fromJSON(tt);
            return jt(rt, "argument-error"), rt
          }
          static samlCredentialFromTaggedObject(tt) {
            let {
              _tokenResponse: rt
            } = tt;
            if (!rt) return null;
            const {
              pendingToken: Bt,
              providerId: kt
            } = rt;
            if (!Bt || !kt) return null;
            try {
              return LB._create(kt, Bt)
            } catch (St) {
              return null
            }
          }
        }
        class DB extends BB {
          constructor() {
            super("twitter.com")
          }
          static credential(tt, rt) {
            return vr._fromParams({
              providerId: DB.PROVIDER_ID,
              signInMethod: DB.TWITTER_SIGN_IN_METHOD,
              oauthToken: tt,
              oauthTokenSecret: rt
            })
          }
          static credentialFromResult(tt) {
            return DB.credentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return DB.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: rt
            } = tt;
            if (!rt) return null;
            const {
              oauthAccessToken: Bt,
              oauthTokenSecret: kt
            } = rt;
            if (!Bt || !kt) return null;
            try {
              return DB.credential(Bt, kt)
            } catch (St) {
              return null
            }
          }
        }
        async function dB(tt, rt) {
          return At(tt, "POST", "/v1/accounts:signUp", Tt(tt, rt))
        }
        DB.TWITTER_SIGN_IN_METHOD = "twitter.com", DB.PROVIDER_ID = "twitter.com";
        class xB {
          constructor(tt) {
            this.user = tt.user, this.providerId = tt.providerId, this._tokenResponse = tt._tokenResponse, this.operationType = tt.operationType
          }
          static async _fromIdTokenResponse(tt, rt, Bt) {
            let kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const St = await Sr._fromIdTokenResponse(tt, Bt, kt),
              Nt = nB(Bt);
            return new xB({
              user: St,
              providerId: Nt,
              _tokenResponse: Bt,
              operationType: rt
            })
          }
          static async _forOperation(tt, rt, Bt) {
            await tt._updateTokensIfNecessary(Bt, !0);
            const kt = nB(Bt);
            return new xB({
              user: tt,
              providerId: kt,
              _tokenResponse: Bt,
              operationType: rt
            })
          }
        }

        function nB(tt) {
          return tt.providerId ? tt.providerId : "phoneNumber" in tt ? "phone" : null
        }
        async function UB(tt) {
          var rt;
          const Bt = pr(tt);
          if (await Bt._initializationPromise, null === (rt = Bt.currentUser) || void 0 === rt ? void 0 : rt.isAnonymous) return new xB({
            user: Bt.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const kt = await dB(Bt, {
              returnSecureToken: !0
            }),
            St = await xB._fromIdTokenResponse(Bt, "signIn", kt, !0);
          return await Bt._updateCurrentUser(St.user), St
        }
        class MB extends kt.h {
          constructor(tt, rt, Bt, kt) {
            var St;
            super(rt.code, rt.message), this.operationType = Bt, this.user = kt, Object.setPrototypeOf(this, MB.prototype), this.customData = {
              appName: tt.name,
              tenantId: null !== (St = tt.tenantId) && void 0 !== St ? St : void 0,
              _serverResponse: rt.customData._serverResponse,
              operationType: Bt
            }
          }
          static _fromErrorAndOperation(tt, rt, Bt, kt) {
            return new MB(tt, rt, Bt, kt)
          }
        }

        function iB(tt, rt, Bt, kt) {
          return ("reauthenticate" === rt ? Bt._getReauthenticationResolver(tt) : Bt._getIdTokenResponse(tt)).catch((Bt => {
            if ("auth/multi-factor-auth-required" === Bt.code) throw MB._fromErrorAndOperation(tt, Bt, rt, kt);
            throw Bt
          }))
        }

        function WB(tt) {
          return new Set(tt.map((tt => {
            let {
              providerId: rt
            } = tt;
            return rt
          })).filter((tt => !!tt)))
        }
        async function fB(tt, rt) {
          const Bt = (0, kt.M)(tt);
          await ZB(!0, Bt, rt);
          const {
            providerUserInfo: St
          } = await async function(tt, rt) {
            return ut(tt, "POST", "/v1/accounts:update", rt)
          }(Bt.auth, {
            idToken: await Bt.getIdToken(),
            deleteProvider: [rt]
          }), Nt = WB(St || []);
          return Bt.providerData = Bt.providerData.filter((tt => Nt.has(tt.providerId))), Nt.has("phone") || (Bt.phoneNumber = null), await Bt.auth._persistUserIfCurrent(Bt), Bt
        }
        async function KB(tt, rt) {
          let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const kt = await Gt(tt, rt._linkToIdToken(tt.auth, await tt.getIdToken()), Bt);
          return xB._forOperation(tt, "link", kt)
        }
        async function ZB(tt, rt, Bt) {
          await tr(rt);
          const kt = !1 === tt ? "provider-already-linked" : "no-such-provider";
          jt(WB(rt.providerData).has(Bt) === tt, rt.auth, kt)
        }
        async function XB(tt, rt) {
          let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: kt
          } = tt, St = "reauthenticate";
          try {
            const Nt = await Gt(tt, iB(kt, St, rt, tt), Bt);
            jt(Nt.idToken, kt, "internal-error");
            const gt = It(Nt.idToken);
            jt(gt, kt, "internal-error");
            const {
              sub: Lt
            } = gt;
            return jt(tt.uid === Lt, kt, "user-mismatch"), xB._forOperation(tt, St, Nt)
          } catch (Nt) {
            throw "auth/user-not-found" === (null === Nt || void 0 === Nt ? void 0 : Nt.code) && Xt(kt, "user-mismatch"), Nt
          }
        }
        async function QB(tt, rt) {
          let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const kt = "signIn",
            St = await iB(tt, kt, rt),
            Nt = await xB._fromIdTokenResponse(tt, kt, St);
          return Bt || await tt._updateCurrentUser(Nt.user), Nt
        }
        async function wB(tt, rt) {
          return QB(pr(tt), rt)
        }
        async function hB(tt, rt) {
          const Bt = (0, kt.M)(tt);
          return await ZB(!1, Bt, rt.providerId), KB(Bt, rt)
        }
        async function OB(tt, rt) {
          return XB((0, kt.M)(tt), rt)
        }
        async function jB(tt, rt) {
          const Bt = pr(tt),
            kt = await async function(tt, rt) {
              return At(tt, "POST", "/v1/accounts:signInWithCustomToken", Tt(tt, rt))
            }(Bt, {
              token: rt,
              returnSecureToken: !0
            }), St = await xB._fromIdTokenResponse(Bt, "signIn", kt);
          return await Bt._updateCurrentUser(St.user), St
        }
        class PB {
          constructor(tt, rt) {
            this.factorId = tt, this.uid = rt.mfaEnrollmentId, this.enrollmentTime = new Date(rt.enrolledAt).toUTCString(), this.displayName = rt.displayName
          }
          static _fromServerResponse(tt, rt) {
            return "phoneInfo" in rt ? cB._fromServerResponse(tt, rt) : "totpInfo" in rt ? bB._fromServerResponse(tt, rt) : Xt(tt, "internal-error")
          }
        }
        class cB extends PB {
          constructor(tt) {
            super("phone", tt), this.phoneNumber = tt.phoneInfo
          }
          static _fromServerResponse(tt, rt) {
            return new cB(rt)
          }
        }
        class bB extends PB {
          constructor(tt) {
            super("totp", tt)
          }
          static _fromServerResponse(tt, rt) {
            return new bB(rt)
          }
        }

        function mB(tt, rt, Bt) {
          var kt;
          jt((null === (kt = Bt.url) || void 0 === kt ? void 0 : kt.length) > 0, tt, "invalid-continue-uri"), jt("undefined" === typeof Bt.dynamicLinkDomain || Bt.dynamicLinkDomain.length > 0, tt, "invalid-dynamic-link-domain"), rt.continueUrl = Bt.url, rt.dynamicLinkDomain = Bt.dynamicLinkDomain, rt.canHandleCodeInApp = Bt.handleCodeInApp, Bt.iOS && (jt(Bt.iOS.bundleId.length > 0, tt, "missing-ios-bundle-id"), rt.iOSBundleId = Bt.iOS.bundleId), Bt.android && (jt(Bt.android.packageName.length > 0, tt, "missing-android-pkg-name"), rt.androidInstallApp = Bt.android.installApp, rt.androidMinimumVersionCode = Bt.android.minimumVersion, rt.androidPackageName = Bt.android.packageName)
        }
        async function yB(tt, rt, Bt) {
          var kt;
          const St = pr(tt),
            Nt = {
              requestType: "PASSWORD_RESET",
              email: rt,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (kt = St._getRecaptchaConfig()) || void 0 === kt ? void 0 : kt.emailPasswordEnabled) {
            const tt = await mr(St, Nt, "getOobCode", !0);
            Bt && mB(St, tt, Bt), await lr(St, tt)
          } else Bt && mB(St, Nt, Bt), await lr(St, Nt).catch((async tt => {
            if ("auth/missing-recaptcha-token" !== tt.code) return Promise.reject(tt);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const tt = await mr(St, Nt, "getOobCode", !0);
              Bt && mB(St, tt, Bt), await lr(St, tt)
            }
          }))
        }
        async function FB(tt, rt, Bt) {
          await Jr((0, kt.M)(tt), {
            oobCode: rt,
            newPassword: Bt
          })
        }
        async function pB(tt, rt) {
          await async function(tt, rt) {
            return ut(tt, "POST", "/v1/accounts:update", Tt(tt, rt))
          }((0, kt.M)(tt), {
            oobCode: rt
          })
        }
        async function aB(tt, rt) {
          const Bt = (0, kt.M)(tt),
            St = await Jr(Bt, {
              oobCode: rt
            }),
            Nt = St.requestType;
          switch (jt(Nt, Bt, "internal-error"), Nt) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              jt(St.newEmail, Bt, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              jt(St.mfaInfo, Bt, "internal-error");
            default:
              jt(St.email, Bt, "internal-error")
          }
          let gt = null;
          return St.mfaInfo && (gt = PB._fromServerResponse(pr(Bt), St.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === St.requestType ? St.newEmail : St.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === St.requestType ? St.email : St.newEmail) || null,
              multiFactorInfo: gt
            },
            operation: Nt
          }
        }
        async function sB(tt, rt) {
          const {
            data: Bt
          } = await aB((0, kt.M)(tt), rt);
          return Bt.email
        }
        async function CB(tt, rt, Bt) {
          var kt;
          const St = pr(tt),
            Nt = {
              returnSecureToken: !0,
              email: rt,
              password: Bt,
              clientType: "CLIENT_TYPE_WEB"
            };
          let gt;
          if (null === (kt = St._getRecaptchaConfig()) || void 0 === kt ? void 0 : kt.emailPasswordEnabled) {
            const tt = await mr(St, Nt, "signUpPassword");
            gt = dB(St, tt)
          } else gt = dB(St, Nt).catch((async tt => {
            if ("auth/missing-recaptcha-token" === tt.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const tt = await mr(St, Nt, "signUpPassword");
              return dB(St, tt)
            }
            return Promise.reject(tt)
          }));
          const Lt = await gt.catch((tt => Promise.reject(tt))),
            Yt = await xB._fromIdTokenResponse(St, "signIn", Lt);
          return await St._updateCurrentUser(Yt.user), Yt
        }

        function VB(tt, rt, Bt) {
          return wB((0, kt.M)(tt), tB.credential(rt, Bt))
        }
        async function TB(tt, rt, Bt) {
          var kt;
          const St = pr(tt),
            Nt = {
              requestType: "EMAIL_SIGNIN",
              email: rt,
              clientType: "CLIENT_TYPE_WEB"
            };

          function gt(tt, rt) {
            jt(rt.handleCodeInApp, St, "argument-error"), rt && mB(St, tt, rt)
          }
          if (null === (kt = St._getRecaptchaConfig()) || void 0 === kt ? void 0 : kt.emailPasswordEnabled) {
            const tt = await mr(St, Nt, "getOobCode", !0);
            gt(tt, Bt), await or(St, tt)
          } else gt(Nt, Bt), await or(St, Nt).catch((async tt => {
            if ("auth/missing-recaptcha-token" !== tt.code) return Promise.reject(tt);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const tt = await mr(St, Nt, "getOobCode", !0);
              gt(tt, Bt), await or(St, tt)
            }
          }))
        }

        function uB(tt, rt) {
          const Bt = Rr.parseLink(rt);
          return "EMAIL_SIGNIN" === (null === Bt || void 0 === Bt ? void 0 : Bt.operation)
        }
        async function JB(tt, rt, Bt) {
          const St = (0, kt.M)(tt),
            Nt = tB.credentialWithLink(rt, Bt || bt());
          return jt(Nt._tenantId === (St.tenantId || null), St, "tenant-id-mismatch"), wB(St, Nt)
        }
        async function AB(tt, rt) {
          const Bt = {
              identifier: rt,
              continueUri: mt() ? bt() : "http://localhost"
            },
            {
              signinMethods: St
            } = await async function(tt, rt) {
              return ut(tt, "POST", "/v1/accounts:createAuthUri", Tt(tt, rt))
            }((0, kt.M)(tt), Bt);
          return St || []
        }
        async function qB(tt, rt) {
          const Bt = (0, kt.M)(tt),
            St = {
              requestType: "VERIFY_EMAIL",
              idToken: await tt.getIdToken()
            };
          rt && mB(Bt.auth, St, rt);
          const {
            email: Nt
          } = await async function(tt, rt) {
            return zr(tt, rt)
          }(Bt.auth, St);
          Nt !== tt.email && await tt.reload()
        }
        async function zB(tt, rt, Bt) {
          const St = (0, kt.M)(tt),
            Nt = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await tt.getIdToken(),
              newEmail: rt
            };
          Bt && mB(St.auth, Nt, Bt);
          const {
            email: gt
          } = await async function(tt, rt) {
            return zr(tt, rt)
          }(St.auth, Nt);
          gt !== tt.email && await tt.reload()
        }
        async function lB(tt, rt) {
          let {
            displayName: Bt,
            photoURL: St
          } = rt;
          if (void 0 === Bt && void 0 === St) return;
          const Nt = (0, kt.M)(tt),
            gt = {
              idToken: await Nt.getIdToken(),
              displayName: Bt,
              photoUrl: St,
              returnSecureToken: !0
            },
            Lt = await Gt(Nt, async function(tt, rt) {
              return ut(tt, "POST", "/v1/accounts:update", rt)
            }(Nt.auth, gt));
          Nt.displayName = Lt.displayName || null, Nt.photoURL = Lt.photoUrl || null;
          const Yt = Nt.providerData.find((tt => {
            let {
              providerId: rt
            } = tt;
            return "password" === rt
          }));
          Yt && (Yt.displayName = Nt.displayName, Yt.photoURL = Nt.photoURL), await Nt._updateTokensIfNecessary(Lt)
        }

        function oB(tt, rt) {
          return HB((0, kt.M)(tt), rt, null)
        }

        function eB(tt, rt) {
          return HB((0, kt.M)(tt), null, rt)
        }
        async function HB(tt, rt, Bt) {
          const {
            auth: kt
          } = tt, St = {
            idToken: await tt.getIdToken(),
            returnSecureToken: !0
          };
          rt && (St.email = rt), Bt && (St.password = Bt);
          const Nt = await Gt(tt, Ar(kt, St));
          await tt._updateTokensIfNecessary(Nt, !0)
        }
        class vB {
          constructor(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = tt, this.providerId = rt, this.profile = Bt
          }
        }
        class IB extends vB {
          constructor(tt, rt, Bt, kt) {
            super(tt, rt, Bt), this.username = kt
          }
        }
        class GB extends vB {
          constructor(tt, rt) {
            super(tt, "facebook.com", rt)
          }
        }
        class RB extends IB {
          constructor(tt, rt) {
            super(tt, "github.com", rt, "string" === typeof(null === rt || void 0 === rt ? void 0 : rt.login) ? null === rt || void 0 === rt ? void 0 : rt.login : null)
          }
        }
        class EB extends vB {
          constructor(tt, rt) {
            super(tt, "google.com", rt)
          }
        }
        class tk extends IB {
          constructor(tt, rt, Bt) {
            super(tt, "twitter.com", rt, Bt)
          }
        }

        function rk(tt) {
          const {
            user: rt,
            _tokenResponse: Bt
          } = tt;
          return rt.isAnonymous && !Bt ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(tt) {
            var rt, Bt;
            if (!tt) return null;
            const {
              providerId: kt
            } = tt, St = tt.rawUserInfo ? JSON.parse(tt.rawUserInfo) : {}, Nt = tt.isNewUser || "identitytoolkit#SignupNewUserResponse" === tt.kind;
            if (!kt && (null === tt || void 0 === tt ? void 0 : tt.idToken)) {
              const kt = null === (Bt = null === (rt = It(tt.idToken)) || void 0 === rt ? void 0 : rt.firebase) || void 0 === Bt ? void 0 : Bt.sign_in_provider;
              if (kt) return new vB(Nt, "anonymous" !== kt && "custom" !== kt ? kt : null)
            }
            if (!kt) return null;
            switch (kt) {
              case "facebook.com":
                return new GB(Nt, St);
              case "github.com":
                return new RB(Nt, St);
              case "google.com":
                return new EB(Nt, St);
              case "twitter.com":
                return new tk(Nt, St, tt.screenName || null);
              case "custom":
              case "anonymous":
                return new vB(Nt, null);
              default:
                return new vB(Nt, kt, St)
            }
          }(Bt)
        }

        function Bk(tt, rt) {
          return (0, kt.M)(tt).setPersistence(rt)
        }

        function kk(tt) {
          return pr(tt).initializeRecaptchaConfig()
        }

        function Sk(tt, rt, Bt, St) {
          return (0, kt.M)(tt).onIdTokenChanged(rt, Bt, St)
        }

        function Nk(tt, rt, Bt) {
          return (0, kt.M)(tt).beforeAuthStateChanged(rt, Bt)
        }

        function gk(tt, rt, Bt, St) {
          return (0, kt.M)(tt).onAuthStateChanged(rt, Bt, St)
        }

        function Lk(tt) {
          (0, kt.M)(tt).useDeviceLanguage()
        }

        function Yk(tt, rt) {
          return (0, kt.M)(tt).updateCurrentUser(rt)
        }

        function Dk(tt) {
          return (0, kt.M)(tt).signOut()
        }
        async function dk(tt) {
          return (0, kt.M)(tt).delete()
        }
        class xk {
          constructor(tt, rt, Bt) {
            this.type = tt, this.credential = rt, this.auth = Bt
          }
          static _fromIdtoken(tt, rt) {
            return new xk("enroll", tt, rt)
          }
          static _fromMfaPendingCredential(tt) {
            return new xk("signin", tt)
          }
          toJSON() {
            const tt = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [tt]: this.credential
              }
            }
          }
          static fromJSON(tt) {
            var rt, Bt;
            if (null === tt || void 0 === tt ? void 0 : tt.multiFactorSession) {
              if (null === (rt = tt.multiFactorSession) || void 0 === rt ? void 0 : rt.pendingCredential) return xk._fromMfaPendingCredential(tt.multiFactorSession.pendingCredential);
              if (null === (Bt = tt.multiFactorSession) || void 0 === Bt ? void 0 : Bt.idToken) return xk._fromIdtoken(tt.multiFactorSession.idToken)
            }
            return null
          }
        }
        class nk {
          constructor(tt, rt, Bt) {
            this.session = tt, this.hints = rt, this.signInResolver = Bt
          }
          static _fromError(tt, rt) {
            const Bt = pr(tt),
              kt = rt.customData._serverResponse,
              St = (kt.mfaInfo || []).map((tt => PB._fromServerResponse(Bt, tt)));
            jt(kt.mfaPendingCredential, Bt, "internal-error");
            const Nt = xk._fromMfaPendingCredential(kt.mfaPendingCredential);
            return new nk(Nt, St, (async tt => {
              const St = await tt._process(Bt, Nt);
              delete kt.mfaInfo, delete kt.mfaPendingCredential;
              const gt = Object.assign(Object.assign({}, kt), {
                idToken: St.idToken,
                refreshToken: St.refreshToken
              });
              switch (rt.operationType) {
                case "signIn":
                  const tt = await xB._fromIdTokenResponse(Bt, rt.operationType, gt);
                  return await Bt._updateCurrentUser(tt.user), tt;
                case "reauthenticate":
                  return jt(rt.user, Bt, "internal-error"), xB._forOperation(rt.user, rt.operationType, gt);
                default:
                  Xt(Bt, "internal-error")
              }
            }))
          }
          async resolveSignIn(tt) {
            const rt = tt;
            return this.signInResolver(rt)
          }
        }

        function Uk(tt, rt) {
          var Bt;
          const St = (0, kt.M)(tt),
            Nt = rt;
          return jt(rt.customData.operationType, St, "argument-error"), jt(null === (Bt = Nt.customData._serverResponse) || void 0 === Bt ? void 0 : Bt.mfaPendingCredential, St, "argument-error"), nk._fromError(St, Nt)
        }
        class Mk {
          constructor(tt) {
            this.user = tt, this.enrolledFactors = [], tt._onReload((rt => {
              rt.mfaInfo && (this.enrolledFactors = rt.mfaInfo.map((rt => PB._fromServerResponse(tt.auth, rt))))
            }))
          }
          static _fromUser(tt) {
            return new Mk(tt)
          }
          async getSession() {
            return xk._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(tt, rt) {
            const Bt = tt,
              kt = await this.getSession(),
              St = await Gt(this.user, Bt._process(this.user.auth, kt, rt));
            return await this.user._updateTokensIfNecessary(St), this.user.reload()
          }
          async unenroll(tt) {
            const rt = "string" === typeof tt ? tt : tt.uid,
              Bt = await this.user.getIdToken();
            try {
              const tt = await Gt(this.user, (kt = this.user.auth, St = {
                idToken: Bt,
                mfaEnrollmentId: rt
              }, ut(kt, "POST", "/v2/accounts/mfaEnrollment:withdraw", Tt(kt, St))));
              this.enrolledFactors = this.enrolledFactors.filter((tt => {
                let {
                  uid: Bt
                } = tt;
                return Bt !== rt
              })), await this.user._updateTokensIfNecessary(tt), await this.user.reload()
            } catch (Nt) {
              throw Nt
            }
            var kt, St
          }
        }
        const ik = new WeakMap;

        function Wk(tt) {
          const rt = (0, kt.M)(tt);
          return ik.has(rt) || ik.set(rt, Mk._fromUser(rt)), ik.get(rt)
        }
        const fk = "__sak";
        class Kk {
          constructor(tt, rt) {
            this.storageRetriever = tt, this.type = rt
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(fk, "1"), this.storage.removeItem(fk), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (tt) {
              return Promise.resolve(!1)
            }
          }
          _set(tt, rt) {
            return this.storage.setItem(tt, JSON.stringify(rt)), Promise.resolve()
          }
          _get(tt) {
            const rt = this.storage.getItem(tt);
            return Promise.resolve(rt ? JSON.parse(rt) : null)
          }
          _remove(tt) {
            return this.storage.removeItem(tt), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Zk extends Kk {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (tt, rt) => this.onStorageEvent(tt, rt), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const tt = (0, kt.O)();
              return Ur(tt) || Zr(tt)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (tt) {
                return !1
              }
            }(), this.fallbackToPolling = Xr(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(tt) {
            for (const rt of Object.keys(this.listeners)) {
              const Bt = this.storage.getItem(rt),
                kt = this.localCache[rt];
              Bt !== kt && tt(rt, kt, Bt)
            }
          }
          onStorageEvent(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!tt.key) return void this.forAllChangedKeys(((tt, rt, Bt) => {
              this.notifyListeners(tt, Bt)
            }));
            const Bt = tt.key;
            if (rt ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const kt = this.storage.getItem(Bt);
              if (tt.newValue !== kt) null !== tt.newValue ? this.storage.setItem(Bt, tt.newValue) : this.storage.removeItem(Bt);
              else if (this.localCache[Bt] === tt.newValue && !rt) return
            }
            const St = () => {
                const tt = this.storage.getItem(Bt);
                (rt || this.localCache[Bt] !== tt) && this.notifyListeners(Bt, tt)
              },
              Nt = this.storage.getItem(Bt);
            (0, kt.W)() && 10 === document.documentMode && Nt !== tt.newValue && tt.newValue !== tt.oldValue ? setTimeout(St, 10) : St()
          }
          notifyListeners(tt, rt) {
            this.localCache[tt] = rt;
            const Bt = this.listeners[tt];
            if (Bt)
              for (const kt of Array.from(Bt)) kt(rt ? JSON.parse(rt) : rt)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((tt, rt, Bt) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: tt,
                  oldValue: rt,
                  newValue: Bt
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
          _addListener(tt, rt) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[tt] || (this.listeners[tt] = new Set, this.localCache[tt] = this.storage.getItem(tt)), this.listeners[tt].add(rt)
          }
          _removeListener(tt, rt) {
            this.listeners[tt] && (this.listeners[tt].delete(rt), 0 === this.listeners[tt].size && delete this.listeners[tt]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(tt, rt) {
            await super._set(tt, rt), this.localCache[tt] = JSON.stringify(rt)
          }
          async _get(tt) {
            const rt = await super._get(tt);
            return this.localCache[tt] = JSON.stringify(rt), rt
          }
          async _remove(tt) {
            await super._remove(tt), delete this.localCache[tt]
          }
        }
        Zk.type = "LOCAL";
        const Xk = Zk;
        class Qk extends Kk {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(tt, rt) {}
          _removeListener(tt, rt) {}
        }
        Qk.type = "SESSION";
        const wk = Qk;
        class hk {
          constructor(tt) {
            this.eventTarget = tt, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(tt) {
            const rt = this.receivers.find((rt => rt.isListeningto(tt)));
            if (rt) return rt;
            const Bt = new hk(tt);
            return this.receivers.push(Bt), Bt
          }
          isListeningto(tt) {
            return this.eventTarget === tt
          }
          async handleEvent(tt) {
            const rt = tt,
              {
                eventId: Bt,
                eventType: kt,
                data: St
              } = rt.data,
              Nt = this.handlersMap[kt];
            if (!(null === Nt || void 0 === Nt ? void 0 : Nt.size)) return;
            rt.ports[0].postMessage({
              status: "ack",
              eventId: Bt,
              eventType: kt
            });
            const gt = Array.from(Nt).map((async tt => tt(rt.origin, St))),
              Lt = await
            function(tt) {
              return Promise.all(tt.map((async tt => {
                try {
                  return {
                    fulfilled: !0,
                    value: await tt
                  }
                } catch (rt) {
                  return {
                    fulfilled: !1,
                    reason: rt
                  }
                }
              })))
            }(gt);
            rt.ports[0].postMessage({
              status: "done",
              eventId: Bt,
              eventType: kt,
              response: Lt
            })
          }
          _subscribe(tt, rt) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[tt] || (this.handlersMap[tt] = new Set), this.handlersMap[tt].add(rt)
          }
          _unsubscribe(tt, rt) {
            this.handlersMap[tt] && rt && this.handlersMap[tt].delete(rt), rt && 0 !== this.handlersMap[tt].size || delete this.handlersMap[tt], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function Ok() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            Bt = "";
          for (let kt = 0; kt < rt; kt++) Bt += Math.floor(10 * Math.random());
          return tt + Bt
        }
        hk.receivers = [];
        class jk {
          constructor(tt) {
            this.target = tt, this.handlers = new Set
          }
          removeMessageHandler(tt) {
            tt.messageChannel && (tt.messageChannel.port1.removeEventListener("message", tt.Wn), tt.messageChannel.port1.close()), this.handlers.delete(tt)
          }
          async _send(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const kt = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!kt) throw new Error("connection_unavailable");
            let St, Nt;
            return new Promise(((gt, Lt) => {
              const Yt = Ok("", 20);
              kt.port1.start();
              const Dt = setTimeout((() => {
                Lt(new Error("unsupported_event"))
              }), Bt);
              Nt = {
                messageChannel: kt,
                Wn(tt) {
                  const rt = tt;
                  if (rt.data.eventId === Yt) switch (rt.data.status) {
                    case "ack":
                      clearTimeout(Dt), St = setTimeout((() => {
                        Lt(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(St), gt(rt.data.response);
                      break;
                    default:
                      clearTimeout(Dt), clearTimeout(St), Lt(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Nt), kt.port1.addEventListener("message", Nt.Wn), this.target.postMessage({
                eventType: tt,
                eventId: Yt,
                data: rt
              }, [kt.port2])
            })).finally((() => {
              Nt && this.removeMessageHandler(Nt)
            }))
          }
        }

        function Pk() {
          return window
        }

        function ck() {
          return "undefined" !== typeof Pk().WorkerGlobalScope && "function" === typeof Pk().importScripts
        }
        const bk = "firebaseLocalStorageDb",
          mk = "firebaseLocalStorage",
          yk = "fbase_key";
        class Fk {
          constructor(tt) {
            this.request = tt
          }
          toPromise() {
            return new Promise(((tt, rt) => {
              this.request.addEventListener("success", (() => {
                tt(this.request.result)
              })), this.request.addEventListener("error", (() => {
                rt(this.request.error)
              }))
            }))
          }
        }

        function pk(tt, rt) {
          return tt.transaction([mk], rt ? "readwrite" : "readonly").objectStore(mk)
        }

        function ak() {
          const tt = indexedDB.open(bk, 1);
          return new Promise(((rt, Bt) => {
            tt.addEventListener("error", (() => {
              Bt(tt.error)
            })), tt.addEventListener("upgradeneeded", (() => {
              const rt = tt.result;
              try {
                rt.createObjectStore(mk, {
                  keyPath: yk
                })
              } catch (kt) {
                Bt(kt)
              }
            })), tt.addEventListener("success", (async () => {
              const Bt = tt.result;
              Bt.objectStoreNames.contains(mk) ? rt(Bt) : (Bt.close(), await
                function() {
                  const tt = indexedDB.deleteDatabase(bk);
                  return new Fk(tt).toPromise()
                }(), rt(await ak()))
            }))
          }))
        }
        async function sk(tt, rt, Bt) {
          const kt = pk(tt, !0).put({
            [yk]: rt,
            value: Bt
          });
          return new Fk(kt).toPromise()
        }

        function Ck(tt, rt) {
          const Bt = pk(tt, !0).delete(rt);
          return new Fk(Bt).toPromise()
        }
        class Vk {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await ak()), this.db
          }
          async _withRetries(tt) {
            let rt = 0;
            for (;;) try {
              const rt = await this._openDb();
              return await tt(rt)
            } catch (Bt) {
              if (rt++ > 3) throw Bt;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return ck() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = hk._getInstance(ck() ? self : null), this.receiver._subscribe("keyChanged", (async (tt, rt) => ({
              keyProcessed: (await this._poll()).includes(rt.key)
            }))), this.receiver._subscribe("ping", (async (tt, rt) => ["keyChanged"]))
          }
          async initializeSender() {
            var tt, rt;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (tt) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new jk(this.activeServiceWorker);
            const Bt = await this.sender._send("ping", {}, 800);
            Bt && (null === (tt = Bt[0]) || void 0 === tt ? void 0 : tt.fulfilled) && (null === (rt = Bt[0]) || void 0 === rt ? void 0 : rt.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(tt) {
            if (this.sender && this.activeServiceWorker && function() {
                var tt;
                return (null === (tt = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === tt ? void 0 : tt.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: tt
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (rt) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const tt = await ak();
              return await sk(tt, fk, "1"), await Ck(tt, fk), !0
            } catch (tt) {}
            return !1
          }
          async _withPendingWrite(tt) {
            this.pendingWrites++;
            try {
              await tt()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(tt, rt) {
            return this._withPendingWrite((async () => (await this._withRetries((Bt => sk(Bt, tt, rt))), this.localCache[tt] = rt, this.notifyServiceWorker(tt))))
          }
          async _get(tt) {
            const rt = await this._withRetries((rt => async function(tt, rt) {
              const Bt = pk(tt, !1).get(rt),
                kt = await new Fk(Bt).toPromise();
              return void 0 === kt ? null : kt.value
            }(rt, tt)));
            return this.localCache[tt] = rt, rt
          }
          async _remove(tt) {
            return this._withPendingWrite((async () => (await this._withRetries((rt => Ck(rt, tt))), delete this.localCache[tt], this.notifyServiceWorker(tt))))
          }
          async _poll() {
            const tt = await this._withRetries((tt => {
              const rt = pk(tt, !1).getAll();
              return new Fk(rt).toPromise()
            }));
            if (!tt) return [];
            if (0 !== this.pendingWrites) return [];
            const rt = [],
              Bt = new Set;
            for (const {
                fbase_key: kt,
                value: St
              }
              of tt) Bt.add(kt), JSON.stringify(this.localCache[kt]) !== JSON.stringify(St) && (this.notifyListeners(kt, St), rt.push(kt));
            for (const kt of Object.keys(this.localCache)) this.localCache[kt] && !Bt.has(kt) && (this.notifyListeners(kt, null), rt.push(kt));
            return rt
          }
          notifyListeners(tt, rt) {
            this.localCache[tt] = rt;
            const Bt = this.listeners[tt];
            if (Bt)
              for (const kt of Array.from(Bt)) kt(rt)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(tt, rt) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[tt] || (this.listeners[tt] = new Set, this._get(tt)), this.listeners[tt].add(rt)
          }
          _removeListener(tt, rt) {
            this.listeners[tt] && (this.listeners[tt].delete(rt), 0 === this.listeners[tt].size && delete this.listeners[tt]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Vk.type = "LOCAL";
        const Tk = Vk;
        const uk = 1e12;
        class Jk {
          constructor(tt) {
            this.auth = tt, this.counter = uk, this._widgets = new Map
          }
          render(tt, rt) {
            const Bt = this.counter;
            return this._widgets.set(Bt, new Ak(tt, this.auth.name, rt || {})), this.counter++, Bt
          }
          reset(tt) {
            var rt;
            const Bt = tt || uk;
            null === (rt = this._widgets.get(Bt)) || void 0 === rt || rt.delete(), this._widgets.delete(Bt)
          }
          getResponse(tt) {
            var rt;
            const Bt = tt || uk;
            return (null === (rt = this._widgets.get(Bt)) || void 0 === rt ? void 0 : rt.getResponse()) || ""
          }
          async execute(tt) {
            var rt;
            const Bt = tt || uk;
            return null === (rt = this._widgets.get(Bt)) || void 0 === rt || rt.execute(), ""
          }
        }
        class Ak {
          constructor(tt, rt, Bt) {
            this.params = Bt, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const kt = "string" === typeof tt ? document.getElementById(tt) : tt;
            jt(kt, "argument-error", {
              appName: rt
            }), this.container = kt, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(tt) {
                const rt = [],
                  Bt = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let kt = 0; kt < tt; kt++) rt.push(Bt.charAt(Math.floor(Math.random() * Bt.length)));
                return rt.join("")
              }(50);
              const {
                callback: tt,
                "expired-callback": rt
              } = this.params;
              if (tt) try {
                tt(this.responseToken)
              } catch (Bt) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, rt) try {
                  rt()
                } catch (Bt) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const qk = cr("rcb"),
          zk = new Ft(3e4, 6e4);
        class lk {
          constructor() {
            var tt;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (tt = Pk().grecaptcha) || void 0 === tt ? void 0 : tt.render)
          }
          load(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return jt(function(tt) {
              return tt.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(tt)
            }(rt), tt, "argument-error"), this.shouldResolveImmediately(rt) && hr(Pk().grecaptcha) ? Promise.resolve(Pk().grecaptcha) : new Promise(((Bt, St) => {
              const Nt = Pk().setTimeout((() => {
                St(Qt(tt, "network-request-failed"))
              }), zk.get());
              Pk()[qk] = () => {
                Pk().clearTimeout(Nt), delete Pk()[qk];
                const kt = Pk().grecaptcha;
                if (!kt || !hr(kt)) return void St(Qt(tt, "internal-error"));
                const gt = kt.render;
                kt.render = (tt, rt) => {
                  const Bt = gt(tt, rt);
                  return this.counter++, Bt
                }, this.hostLanguage = rt, Bt(kt)
              };
              Pr(`https://www.google.com/recaptcha/api.js??${(0,kt.jb)({onload:qk,render:"explicit",hl:rt})}`).catch((() => {
                clearTimeout(Nt), St(Qt(tt, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(tt) {
            var rt;
            return !!(null === (rt = Pk().grecaptcha) || void 0 === rt ? void 0 : rt.render) && (tt === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class ek {
          async load(tt) {
            return new Jk(tt)
          }
          clearedOneInstance() {}
        }
        const Hk = "recaptcha",
          vk = {
            theme: "light",
            type: "image"
          };
        class Ik {
          constructor(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, vk),
              Bt = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = rt, this.type = Hk, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = pr(Bt), this.isInvisible = "invisible" === this.parameters.size, jt("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const kt = "string" === typeof tt ? document.getElementById(tt) : tt;
            jt(kt, this.auth, "argument-error"), this.container = kt, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new ek : new lk, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const tt = await this.render(),
              rt = this.getAssertedRecaptcha(),
              Bt = rt.getResponse(tt);
            return Bt || new Promise((Bt => {
              const kt = tt => {
                tt && (this.tokenChangeListeners.delete(kt), Bt(tt))
              };
              this.tokenChangeListeners.add(kt), this.isInvisible && rt.execute(tt)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (tt) {
              return Promise.reject(tt)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((tt => {
              throw this.renderPromise = null, tt
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((tt => {
              this.container.removeChild(tt)
            }))
          }
          validateStartingState() {
            jt(!this.parameters.sitekey, this.auth, "argument-error"), jt(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), jt("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(tt) {
            return rt => {
              if (this.tokenChangeListeners.forEach((tt => tt(rt))), "function" === typeof tt) tt(rt);
              else if ("string" === typeof tt) {
                const Bt = Pk()[tt];
                "function" === typeof Bt && Bt(rt)
              }
            }
          }
          assertNotDestroyed() {
            jt(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let tt = this.container;
              if (!this.isInvisible) {
                const rt = document.createElement("div");
                tt.appendChild(rt), tt = rt
              }
              this.widgetId = this.getAssertedRecaptcha().render(tt, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            jt(mt() && !ck(), this.auth, "internal-error"), await
            function() {
              let tt = null;
              return new Promise((rt => {
                "complete" !== document.readyState ? (tt = () => rt(), window.addEventListener("load", tt)) : rt()
              })).catch((rt => {
                throw tt && window.removeEventListener("load", tt), rt
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const tt = await async function(tt) {
              return (await ut(tt, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            jt(tt, this.auth, "internal-error"), this.parameters.sitekey = tt
          }
          getAssertedRecaptcha() {
            return jt(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Gk {
          constructor(tt, rt) {
            this.verificationId = tt, this.onConfirmation = rt
          }
          confirm(tt) {
            const rt = Gr._fromVerification(this.verificationId, tt);
            return this.onConfirmation(rt)
          }
        }
        async function Rk(tt, rt, Bt) {
          const St = pr(tt),
            Nt = await rS(St, rt, (0, kt.M)(Bt));
          return new Gk(Nt, (tt => wB(St, tt)))
        }
        async function Ek(tt, rt, Bt) {
          const St = (0, kt.M)(tt);
          await ZB(!1, St, "phone");
          const Nt = await rS(St.auth, rt, (0, kt.M)(Bt));
          return new Gk(Nt, (tt => hB(St, tt)))
        }
        async function tS(tt, rt, Bt) {
          const St = (0, kt.M)(tt),
            Nt = await rS(St.auth, rt, (0, kt.M)(Bt));
          return new Gk(Nt, (tt => OB(St, tt)))
        }
        async function rS(tt, rt, Bt) {
          var kt;
          const St = await Bt.verify();
          try {
            let Nt;
            if (jt("string" === typeof St, tt, "argument-error"), jt(Bt.type === Hk, tt, "argument-error"), Nt = "string" === typeof rt ? {
                phoneNumber: rt
              } : rt, "session" in Nt) {
              const rt = Nt.session;
              if ("phoneNumber" in Nt) {
                jt("enroll" === rt.type, tt, "internal-error");
                const Bt = await
                function(tt, rt) {
                  return ut(tt, "POST", "/v2/accounts/mfaEnrollment:start", Tt(tt, rt))
                }(tt, {
                  idToken: rt.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Nt.phoneNumber,
                    recaptchaToken: St
                  }
                });
                return Bt.phoneSessionInfo.sessionInfo
              } {
                jt("signin" === rt.type, tt, "internal-error");
                const Bt = (null === (kt = Nt.multiFactorHint) || void 0 === kt ? void 0 : kt.uid) || Nt.multiFactorUid;
                jt(Bt, tt, "missing-multi-factor-info");
                const gt = await
                function(tt, rt) {
                  return ut(tt, "POST", "/v2/accounts/mfaSignIn:start", Tt(tt, rt))
                }(tt, {
                  mfaPendingCredential: rt.credential,
                  mfaEnrollmentId: Bt,
                  phoneSignInInfo: {
                    recaptchaToken: St
                  }
                });
                return gt.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: rt
              } = await async function(tt, rt) {
                return ut(tt, "POST", "/v1/accounts:sendVerificationCode", Tt(tt, rt))
              }(tt, {
                phoneNumber: Nt.phoneNumber,
                recaptchaToken: St
              });
              return rt
            }
          } finally {
            Bt._reset()
          }
        }
        async function BS(tt, rt) {
          await KB((0, kt.M)(tt), rt)
        }
        class kS {
          constructor(tt) {
            this.providerId = kS.PROVIDER_ID, this.auth = pr(tt)
          }
          verifyPhoneNumber(tt, rt) {
            return rS(this.auth, tt, (0, kt.M)(rt))
          }
          static credential(tt, rt) {
            return Gr._fromVerification(tt, rt)
          }
          static credentialFromResult(tt) {
            const rt = tt;
            return kS.credentialFromTaggedObject(rt)
          }
          static credentialFromError(tt) {
            return kS.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: rt
            } = tt;
            if (!rt) return null;
            const {
              phoneNumber: Bt,
              temporaryProof: kt
            } = rt;
            return Bt && kt ? Gr._fromTokenResponse(Bt, kt) : null
          }
        }

        function SS(tt, rt) {
          return rt ? gr(rt) : (jt(tt._popupRedirectResolver, tt, "argument-error"), tt._popupRedirectResolver)
        }
        kS.PROVIDER_ID = "phone", kS.PHONE_SIGN_IN_METHOD = "phone";
        class NS extends ur {
          constructor(tt) {
            super("custom", "custom"), this.params = tt
          }
          _getIdTokenResponse(tt) {
            return Hr(tt, this._buildIdpRequest())
          }
          _linkToIdToken(tt, rt) {
            return Hr(tt, this._buildIdpRequest(rt))
          }
          _getReauthenticationResolver(tt) {
            return Hr(tt, this._buildIdpRequest())
          }
          _buildIdpRequest(tt) {
            const rt = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return tt && (rt.idToken = tt), rt
          }
        }

        function gS(tt) {
          return QB(tt.auth, new NS(tt), tt.bypassAuthState)
        }

        function LS(tt) {
          const {
            auth: rt,
            user: Bt
          } = tt;
          return jt(Bt, rt, "internal-error"), XB(Bt, new NS(tt), tt.bypassAuthState)
        }
        async function YS(tt) {
          const {
            auth: rt,
            user: Bt
          } = tt;
          return jt(Bt, rt, "internal-error"), KB(Bt, new NS(tt), tt.bypassAuthState)
        }
        class DS {
          constructor(tt, rt, Bt, kt) {
            let St = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = tt, this.resolver = Bt, this.user = kt, this.bypassAuthState = St, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(rt) ? rt : [rt]
          }
          execute() {
            return new Promise((async (tt, rt) => {
              this.pendingPromise = {
                resolve: tt,
                reject: rt
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (Bt) {
                this.reject(Bt)
              }
            }))
          }
          async onAuthEvent(tt) {
            const {
              urlResponse: rt,
              sessionId: Bt,
              postBody: kt,
              tenantId: St,
              error: Nt,
              type: gt
            } = tt;
            if (Nt) return void this.reject(Nt);
            const Lt = {
              auth: this.auth,
              requestUri: rt,
              sessionId: Bt,
              tenantId: St || void 0,
              postBody: kt || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(gt)(Lt))
            } catch (Yt) {
              this.reject(Yt)
            }
          }
          onError(tt) {
            this.reject(tt)
          }
          getIdpTask(tt) {
            switch (tt) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return gS;
              case "linkViaPopup":
              case "linkViaRedirect":
                return YS;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return LS;
              default:
                Xt(this.auth, "internal-error")
            }
          }
          resolve(tt) {
            ct(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(tt), this.unregisterAndCleanUp()
          }
          reject(tt) {
            ct(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(tt), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const dS = new Ft(2e3, 1e4);
        async function xS(tt, rt, Bt) {
          const kt = pr(tt);
          ht(tt, rt, rB);
          const St = SS(kt, Bt);
          return new MS(kt, "signInViaPopup", rt, St).executeNotNull()
        }
        async function nS(tt, rt, Bt) {
          const St = (0, kt.M)(tt);
          ht(St.auth, rt, rB);
          const Nt = SS(St.auth, Bt);
          return new MS(St.auth, "reauthViaPopup", rt, Nt, St).executeNotNull()
        }
        async function US(tt, rt, Bt) {
          const St = (0, kt.M)(tt);
          ht(St.auth, rt, rB);
          const Nt = SS(St.auth, Bt);
          return new MS(St.auth, "linkViaPopup", rt, Nt, St).executeNotNull()
        }
        class MS extends DS {
          constructor(tt, rt, Bt, kt, St) {
            super(tt, rt, kt, St), this.provider = Bt, this.authWindow = null, this.pollId = null, MS.currentPopupAction && MS.currentPopupAction.cancel(), MS.currentPopupAction = this
          }
          async executeNotNull() {
            const tt = await this.execute();
            return jt(tt, this.auth, "internal-error"), tt
          }
          async onExecution() {
            ct(1 === this.filter.length, "Popup operations only handle one event");
            const tt = Ok();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], tt), this.authWindow.associatedEvent = tt, this.resolver._originValidation(this.auth).catch((tt => {
              this.reject(tt)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (tt => {
              tt || this.reject(Qt(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var tt;
            return (null === (tt = this.authWindow) || void 0 === tt ? void 0 : tt.associatedEvent) || null
          }
          cancel() {
            this.reject(Qt(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, MS.currentPopupAction = null
          }
          pollUserCancellation() {
            const tt = () => {
              var rt, Bt;
              (null === (Bt = null === (rt = this.authWindow) || void 0 === rt ? void 0 : rt.window) || void 0 === Bt ? void 0 : Bt.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(Qt(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(tt, dS.get())
            };
            tt()
          }
        }
        MS.currentPopupAction = null;
        const iS = "pendingRedirect",
          WS = new Map;
        class fS extends DS {
          constructor(tt, rt) {
            super(tt, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], rt, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let tt = WS.get(this.auth._key());
            if (!tt) {
              try {
                const rt = await async function(tt, rt) {
                  const Bt = QS(rt),
                    kt = XS(tt);
                  if (!await kt._isAvailable()) return !1;
                  const St = "true" === await kt._get(Bt);
                  return await kt._remove(Bt), St
                }(this.resolver, this.auth) ? await super.execute() : null;
                tt = () => Promise.resolve(rt)
              } catch (rt) {
                tt = () => Promise.reject(rt)
              }
              WS.set(this.auth._key(), tt)
            }
            return this.bypassAuthState || WS.set(this.auth._key(), (() => Promise.resolve(null))), tt()
          }
          async onAuthEvent(tt) {
            if ("signInViaRedirect" === tt.type) return super.onAuthEvent(tt);
            if ("unknown" !== tt.type) {
              if (tt.eventId) {
                const rt = await this.auth._redirectUserForId(tt.eventId);
                if (rt) return this.user = rt, super.onAuthEvent(tt);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function KS(tt, rt) {
          return XS(tt)._set(QS(rt), "true")
        }

        function ZS(tt, rt) {
          WS.set(tt._key(), rt)
        }

        function XS(tt) {
          return gr(tt._redirectPersistence)
        }

        function QS(tt) {
          return Dr(iS, tt.config.apiKey, tt.name)
        }

        function wS(tt, rt, Bt) {
          return async function(tt, rt, Bt) {
            const kt = pr(tt);
            ht(tt, rt, rB), await kt._initializationPromise;
            const St = SS(kt, Bt);
            return await KS(St, kt), St._openRedirect(kt, rt, "signInViaRedirect")
          }(tt, rt, Bt)
        }

        function hS(tt, rt, Bt) {
          return async function(tt, rt, Bt) {
            const St = (0, kt.M)(tt);
            ht(St.auth, rt, rB), await St.auth._initializationPromise;
            const Nt = SS(St.auth, Bt);
            await KS(Nt, St.auth);
            const gt = await cS(St);
            return Nt._openRedirect(St.auth, rt, "reauthViaRedirect", gt)
          }(tt, rt, Bt)
        }

        function OS(tt, rt, Bt) {
          return async function(tt, rt, Bt) {
            const St = (0, kt.M)(tt);
            ht(St.auth, rt, rB), await St.auth._initializationPromise;
            const Nt = SS(St.auth, Bt);
            await ZB(!1, St, rt.providerId), await KS(Nt, St.auth);
            const gt = await cS(St);
            return Nt._openRedirect(St.auth, rt, "linkViaRedirect", gt)
          }(tt, rt, Bt)
        }
        async function jS(tt, rt) {
          return await pr(tt)._initializationPromise, PS(tt, rt, !1)
        }
        async function PS(tt, rt) {
          let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const kt = pr(tt),
            St = SS(kt, rt),
            Nt = new fS(kt, St, Bt),
            gt = await Nt.execute();
          return gt && !Bt && (delete gt.user._redirectEventId, await kt._persistUserIfCurrent(gt.user), await kt._setRedirectUser(null, rt)), gt
        }
        async function cS(tt) {
          const rt = Ok(`${tt.uid}:::`);
          return tt._redirectEventId = rt, await tt.auth._setRedirectUser(tt), await tt.auth._persistUserIfCurrent(tt), rt
        }
        class bS {
          constructor(tt) {
            this.auth = tt, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(tt) {
            this.consumers.add(tt), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, tt) && (this.sendToConsumer(this.queuedRedirectEvent, tt), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(tt) {
            this.consumers.delete(tt)
          }
          onEvent(tt) {
            if (this.hasEventBeenHandled(tt)) return !1;
            let rt = !1;
            return this.consumers.forEach((Bt => {
              this.isEventForConsumer(tt, Bt) && (rt = !0, this.sendToConsumer(tt, Bt), this.saveEventToCache(tt))
            })), this.hasHandledPotentialRedirect || ! function(tt) {
              switch (tt.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return yS(tt);
                default:
                  return !1
              }
            }(tt) || (this.hasHandledPotentialRedirect = !0, rt || (this.queuedRedirectEvent = tt, rt = !0)), rt
          }
          sendToConsumer(tt, rt) {
            var Bt;
            if (tt.error && !yS(tt)) {
              const kt = (null === (Bt = tt.error.code) || void 0 === Bt ? void 0 : Bt.split("auth/")[1]) || "internal-error";
              rt.onError(Qt(this.auth, kt))
            } else rt.onAuthEvent(tt)
          }
          isEventForConsumer(tt, rt) {
            const Bt = null === rt.eventId || !!tt.eventId && tt.eventId === rt.eventId;
            return rt.filter.includes(tt.type) && Bt
          }
          hasEventBeenHandled(tt) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(mS(tt))
          }
          saveEventToCache(tt) {
            this.cachedEventUids.add(mS(tt)), this.lastProcessedEventTime = Date.now()
          }
        }

        function mS(tt) {
          return [tt.type, tt.eventId, tt.sessionId, tt.tenantId].filter((tt => tt)).join("-")
        }

        function yS(tt) {
          let {
            type: rt,
            error: Bt
          } = tt;
          return "unknown" === rt && "auth/no-auth-event" === (null === Bt || void 0 === Bt ? void 0 : Bt.code)
        }
        const FS = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          pS = /^https?/;
        async function aS(tt) {
          if (tt.config.emulator) return;
          const {
            authorizedDomains: rt
          } = await async function(tt) {
            return ut(tt, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(tt);
          for (const kt of rt) try {
            if (sS(kt)) return
          } catch (Bt) {}
          Xt(tt, "unauthorized-domain")
        }

        function sS(tt) {
          const rt = bt(),
            {
              protocol: Bt,
              hostname: kt
            } = new URL(rt);
          if (tt.startsWith("chrome-extension://")) {
            const St = new URL(tt);
            return "" === St.hostname && "" === kt ? "chrome-extension:" === Bt && tt.replace("chrome-extension://", "") === rt.replace("chrome-extension://", "") : "chrome-extension:" === Bt && St.hostname === kt
          }
          if (!pS.test(Bt)) return !1;
          if (FS.test(tt)) return kt === tt;
          const St = tt.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + St + "|" + St + ")$", "i").test(kt)
        }
        const CS = new Ft(3e4, 6e4);

        function VS() {
          const tt = Pk().___jsl;
          if (null === tt || void 0 === tt ? void 0 : tt.H)
            for (const rt of Object.keys(tt.H))
              if (tt.H[rt].r = tt.H[rt].r || [], tt.H[rt].L = tt.H[rt].L || [], tt.H[rt].r = [...tt.H[rt].L], tt.CP)
                for (let Bt = 0; Bt < tt.CP.length; Bt++) tt.CP[Bt] = null
        }
        let TS = null;

        function uS(tt) {
          return TS = TS || function(tt) {
            return new Promise(((rt, Bt) => {
              var kt, St, Nt;

              function gt() {
                VS(), gapi.load("gapi.iframes", {
                  callback: () => {
                    rt(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    VS(), Bt(Qt(tt, "network-request-failed"))
                  },
                  timeout: CS.get()
                })
              }
              if (null === (St = null === (kt = Pk().gapi) || void 0 === kt ? void 0 : kt.iframes) || void 0 === St ? void 0 : St.Iframe) rt(gapi.iframes.getContext());
              else {
                if (!(null === (Nt = Pk().gapi) || void 0 === Nt ? void 0 : Nt.load)) {
                  const rt = cr("iframefcb");
                  return Pk()[rt] = () => {
                    gapi.load ? gt() : Bt(Qt(tt, "network-request-failed"))
                  }, Pr(`https://apis.google.com/js/api.js?onload=${rt}`).catch((tt => Bt(tt)))
                }
                gt()
              }
            })).catch((tt => {
              throw TS = null, tt
            }))
          }(tt), TS
        }
        const JS = new Ft(5e3, 15e3),
          AS = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          qS = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function zS(tt) {
          const rt = tt.config;
          jt(rt.authDomain, tt, "auth-domain-config-required");
          const Bt = rt.emulator ? pt(rt, "emulator/auth/iframe") : `https://${tt.config.authDomain}/__/auth/iframe`,
            Nt = {
              apiKey: rt.apiKey,
              appName: tt.name,
              v: St.e
            },
            gt = qS.get(tt.config.apiHost);
          gt && (Nt.eid = gt);
          const Lt = tt._getFrameworks();
          return Lt.length && (Nt.fw = Lt.join(",")), `${Bt}?${(0,kt.jb)(Nt).slice(1)}`
        }
        const lS = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class oS {
          constructor(tt) {
            this.window = tt, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (tt) {}
          }
        }

        function eS(tt, rt, Bt) {
          let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Nt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const gt = Math.max((window.screen.availHeight - Nt) / 2, 0).toString(),
            Lt = Math.max((window.screen.availWidth - St) / 2, 0).toString();
          let Yt = "";
          const Dt = Object.assign(Object.assign({}, lS), {
              width: St.toString(),
              height: Nt.toString(),
              top: gt,
              left: Lt
            }),
            dt = (0, kt.O)().toLowerCase();
          Bt && (Yt = Mr(dt) ? "_blank" : Bt), nr(dt) && (rt = rt || "http://localhost", Dt.scrollbars = "yes");
          const xt = Object.entries(Dt).reduce(((tt, rt) => {
            let [Bt, kt] = rt;
            return `${tt}${Bt}=${kt},`
          }), "");
          if (function() {
              var tt;
              return Zr(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kt.O)()) && !!(null === (tt = window.navigator) || void 0 === tt ? void 0 : tt.standalone)
            }(dt) && "_self" !== Yt) return function(tt, rt) {
            const Bt = document.createElement("a");
            Bt.href = tt, Bt.target = rt;
            const kt = document.createEvent("MouseEvent");
            kt.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), Bt.dispatchEvent(kt)
          }(rt || "", Yt), new oS(null);
          const nt = window.open(rt || "", Yt, xt);
          jt(nt, tt, "popup-blocked");
          try {
            nt.focus()
          } catch (Ut) {}
          return new oS(nt)
        }
        const HS = "__/auth/handler",
          vS = "emulator/auth/handler",
          IS = encodeURIComponent("fac");
        async function GS(tt, rt, Bt, Nt, gt, Lt) {
            jt(tt.config.authDomain, tt, "auth-domain-config-required"), jt(tt.config.apiKey, tt, "invalid-api-key");
            const Yt = {
              apiKey: tt.config.apiKey,
              appName: tt.name,
              authType: Bt,
              redirectUrl: Nt,
              v: St.e,
              eventId: gt
            };
            if (rt instanceof rB) {
              rt.setDefaultLanguage(tt.languageCode), Yt.providerId = rt.providerId || "", (0, kt.U)(rt.getCustomParameters()) || (Yt.customParameters = JSON.stringify(rt.getCustomParameters()));
              for (const [tt, rt] of Object.entries(Lt || {})) Yt[tt] = rt
            }
            if (rt instanceof BB) {
              const tt = rt.getScopes().filter((tt => "" !== tt));
              tt.length > 0 && (Yt.scopes = tt.join(","))
            }
            tt.tenantId && (Yt.tid = tt.tenantId);
            const Dt = Yt;
            for (const kt of Object.keys(Dt)) void 0 === Dt[kt] && delete Dt[kt];
            const dt = await tt._getAppCheckToken(),
              xt = dt ? `#${IS}=${encodeURIComponent(dt)}` : "";
            return `${function(tt){let{config:rt}=tt;if(!rt.emulator)return`
            https: //${rt.authDomain}/${HS}`;return pt(rt,vS)}(tt)}?${(0,kt.jb)(Dt).slice(1)}${xt}`}const RS="webStorageSupport";const ES=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=wk,this._completeRedirectFn=PS,this._overrideRedirectResult=ZS}async _openPopup(tt,rt,Bt,kt){var St;ct(null===(St=this.eventManagers[tt._key()])||void 0===St?void 0:St.manager,"_initialize() not called before _openPopup()");return eS(tt,await GS(tt,rt,Bt,bt(),kt),Ok())}async _openRedirect(tt,rt,Bt,kt){await this._originValidation(tt);return function(tt){Pk().location.href=tt}(await GS(tt,rt,Bt,bt(),kt)),new Promise((()=>{}))}_initialize(tt){const rt=tt._key();if(this.eventManagers[rt]){const{manager:tt,promise:Bt}=this.eventManagers[rt];return tt?Promise.resolve(tt):(ct(Bt,"If manager is not set, promise should be"),Bt)}const Bt=this.initAndGetManager(tt);return this.eventManagers[rt]={promise:Bt},Bt.catch((()=>{delete this.eventManagers[rt]})),Bt}async initAndGetManager(tt){const rt=await async function(tt){const rt=await uS(tt),Bt=Pk().gapi;return jt(Bt,tt,"internal-error"),rt.open({where:document.body,url:zS(tt),messageHandlersFilter:Bt.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:AS,dontclear:!0},(rt=>new Promise((async(Bt,kt)=>{await rt.restyle({setHideOnLeave:!1});const St=Qt(tt,"network-request-failed"),Nt=Pk().setTimeout((()=>{kt(St)}),JS.get());function gt(){Pk().clearTimeout(Nt),Bt(rt)}rt.ping(gt).then(gt,(()=>{kt(St)}))}))))}(tt),Bt=new bS(tt);return rt.register("authEvent",(rt=>{jt(null===rt||void 0===rt?void 0:rt.authEvent,tt,"invalid-auth-event");return{status:Bt.onEvent(rt.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[tt._key()]={manager:Bt},this.iframes[tt._key()]=rt,Bt}_isIframeWebStorageSupported(tt,rt){this.iframes[tt._key()].send(RS,{type:RS},(Bt=>{var kt;const St=null===(kt=null===Bt||void 0===Bt?void 0:Bt[0])||void 0===kt?void 0:kt[RS];void 0!==St&&rt(!!St),Xt(tt,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(tt){const rt=tt._key();return this.originValidationPromises[rt]||(this.originValidationPromises[rt]=aS(tt)),this.originValidationPromises[rt]}get _shouldInitProactively(){return Xr()||Ur()||Zr()}};class tN{constructor(tt){this.factorId=tt}_process(tt,rt,Bt){switch(rt.type){case"enroll":return this._finalizeEnroll(tt,rt.credential,Bt);case"signin":return this._finalizeSignIn(tt,rt.credential);default:return Pt("unexpected MultiFactorSessionType")}}}class rN extends tN{constructor(tt){super("phone"),this.credential=tt}static _fromCredential(tt){return new rN(tt)}_finalizeEnroll(tt,rt,Bt){return function(tt,rt){return ut(tt,"POST","/v2/accounts/mfaEnrollment:finalize",Tt(tt,rt))}(tt,{idToken:rt,displayName:Bt,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(tt,rt){return function(tt,rt){return ut(tt,"POST","/v2/accounts/mfaSignIn:finalize",Tt(tt,rt))}(tt,{mfaPendingCredential:rt,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class BN{constructor(){}static assertion(tt){return rN._fromCredential(tt)}}BN.FACTOR_ID="phone";class kN{static assertionForEnrollment(tt,rt){return SN._fromSecret(tt,rt)}static assertionForSignIn(tt,rt){return SN._fromEnrollmentId(tt,rt)}static async generateSecret(tt){const rt=tt;jt("undefined"!==typeof rt.auth,"internal-error");const Bt=await(kt=rt.auth,St={idToken:rt.credential,totpEnrollmentInfo:{}},ut(kt,"POST","/v2/accounts/mfaEnrollment:start",Tt(kt,St)));var kt,St;return NN._fromStartTotpMfaEnrollmentResponse(Bt,rt.auth)}}kN.FACTOR_ID="totp";class SN extends tN{constructor(tt,rt,Bt){super("totp"),this.otp=tt,this.enrollmentId=rt,this.secret=Bt}static _fromSecret(tt,rt){return new SN(rt,void 0,tt)}static _fromEnrollmentId(tt,rt){return new SN(rt,tt)}async _finalizeEnroll(tt,rt,Bt){return jt("undefined"!==typeof this.secret,tt,"argument-error"),function(tt,rt){return ut(tt,"POST","/v2/accounts/mfaEnrollment:finalize",Tt(tt,rt))}(tt,{idToken:rt,displayName:Bt,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(tt,rt){jt(void 0!==this.enrollmentId&&void 0!==this.otp,tt,"argument-error");const Bt={verificationCode:this.otp};return function(tt,rt){return ut(tt,"POST","/v2/accounts/mfaSignIn:finalize",Tt(tt,rt))}(tt,{mfaPendingCredential:rt,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:Bt})}}class NN{constructor(tt,rt,Bt,kt,St,Nt,gt){this.sessionInfo=Nt,this.auth=gt,this.secretKey=tt,this.hashingAlgorithm=rt,this.codeLength=Bt,this.codeIntervalSeconds=kt,this.enrollmentCompletionDeadline=St}static _fromStartTotpMfaEnrollmentResponse(tt,rt){return new NN(tt.totpSessionInfo.sharedSecretKey,tt.totpSessionInfo.hashingAlgorithm,tt.totpSessionInfo.verificationCodeLength,tt.totpSessionInfo.periodSec,new Date(tt.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),tt.totpSessionInfo.sessionInfo,rt)}_makeTotpVerificationInfo(tt){return{sessionInfo:this.sessionInfo,verificationCode:tt}}generateQrCodeUrl(tt,rt){var Bt;let kt=!1;return(gN(tt)||gN(rt))&&(kt=!0),kt&&(gN(tt)&&(tt=(null===(Bt=this.auth.currentUser)||void 0===Bt?void 0:Bt.email)||"unknownuser"),gN(rt)&&(rt=this.auth.name)),`otpauth://totp/${rt}:${tt}?secret=${this.secretKey}&issuer=${rt}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function gN(tt){return"undefined"===typeof tt||0===(null===tt||void 0===tt?void 0:tt.length)}var LN="@firebase/auth",YN="0.23.2";class DN{constructor(tt){this.auth=tt,this.internalListeners=new Map}getUid(){var tt;return this.assertAuthConfigured(),(null===(tt=this.auth.currentUser)||void 0===tt?void 0:tt.uid)||null}async getToken(tt){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(tt)}}addAuthTokenListener(tt){if(this.assertAuthConfigured(),this.internalListeners.has(tt))return;const rt=this.auth.onIdTokenChanged((rt=>{tt((null===rt||void 0===rt?void 0:rt.stsTokenManager.accessToken)||null)}));this.internalListeners.set(tt,rt),this.updateProactiveRefresh()}removeAuthTokenListener(tt){this.assertAuthConfigured();const rt=this.internalListeners.get(tt);rt&&(this.internalListeners.delete(tt),rt(),this.updateProactiveRefresh())}assertAuthConfigured(){jt(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const dN=(0,kt.I)("authIdTokenMaxAge")||300;let xN=null;const nN=tt=>async rt=>{const Bt=rt&&await rt.getIdTokenResult(),kt=Bt&&((new Date).getTime()-Date.parse(Bt.issuedAtTime))/1e3;if(kt&&kt>dN)return;const St=null===Bt||void 0===Bt?void 0:Bt.token;xN!==St&&(xN=St,await fetch(tt,{method:St?"POST":"DELETE",headers:St?{Authorization:`Bearer ${St}`}:{}}))};function UN(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,St.M)();const rt=(0,St.z)(tt,"auth");if(rt.isInitialized())return rt.getImmediate();const Bt=sr(tt,{popupRedirectResolver:ES,persistence:[Tk,Xk,wk]}),Nt=(0,kt.I)("authTokenSyncURL");if(Nt){const tt=nN(Nt);Nk(Bt,tt,(()=>tt(Bt.currentUser))),Sk(Bt,(rt=>tt(rt)))}const gt=(0,kt.G)("auth");return gt&&Cr(Bt,`http://${gt}`),Bt}var MN;MN="Browser",(0,St.D)(new Lt.f("auth",((tt,rt)=>{let{options:Bt}=rt;const kt=tt.getProvider("app").getImmediate(),St=tt.getProvider("heartbeat"),Nt=tt.getProvider("app-check-internal"),{apiKey:gt,authDomain:Lt}=kt.options;jt(gt&&!gt.includes(":"),"invalid-api-key",{appName:kt.name});const Yt={apiKey:gt,authDomain:Lt,clientPlatform:MN,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Qr(MN)},Dt=new Fr(kt,St,Nt,Yt);return function(tt,rt){const Bt=(null===rt||void 0===rt?void 0:rt.persistence)||[],kt=(Array.isArray(Bt)?Bt:[Bt]).map(gr);(null===rt||void 0===rt?void 0:rt.errorMap)&&tt._updateErrorMap(rt.errorMap),tt._initializeWithPersistence(kt,null===rt||void 0===rt?void 0:rt.popupRedirectResolver)}(Dt,Bt),Dt}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((tt,rt,Bt)=>{tt.getProvider("auth-internal").initialize()}))),(0,St.D)(new Lt.f("auth-internal",(tt=>(tt=>new DN(tt))(pr(tt.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,St.V)(LN,YN,function(tt){switch(tt){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(MN)),(0,St.V)(LN,YN,"esm2017")}};Object.freeze(modules);for(const tt in modules)Object.freeze(modules[tt]);