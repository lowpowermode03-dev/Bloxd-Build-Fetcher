/*! For license information please see sc9uua.345.bdd083d0.chunk.js.LICENSE.txt */
export const id = 345;
export const ids = [345];
export const modules = {
    44715: (mm, Hm, Um) => {
        Um.r(Hm), Um.d(Hm, {
          ActionCodeOperation: () => bm,
          ActionCodeURL: () => YH,
          AuthCredential: () => eH,
          AuthErrorCodes: () => Im,
          EmailAuthCredential: () => WH,
          EmailAuthProvider: () => mU,
          FacebookAuthProvider: () => xU,
          FactorId: () => Pm,
          GithubAuthProvider: () => DU,
          GoogleAuthProvider: () => AU,
          OAuthCredential: () => fH,
          OAuthProvider: () => dU,
          OperationType: () => hm,
          PhoneAuthCredential: () => wH,
          PhoneAuthProvider: () => xx,
          PhoneMultiFactorGenerator: () => dA,
          ProviderId: () => Lm,
          RecaptchaVerifier: () => Gd,
          SAMLAuthProvider: () => PU,
          SignInMethod: () => Fm,
          TotpMultiFactorGenerator: () => xA,
          TotpSecret: () => DA,
          TwitterAuthProvider: () => LU,
          applyActionCode: () => nU,
          beforeAuthStateChanged: () => Ad,
          browserLocalPersistence: () => Md,
          browserPopupRedirectResolver: () => mA,
          browserSessionPersistence: () => Qd,
          checkActionCode: () => oU,
          confirmPasswordReset: () => CU,
          connectAuthEmulator: () => JH,
          createUserWithEmailAndPassword: () => JU,
          debugErrorMap: () => km,
          deleteUser: () => Fd,
          fetchSignInMethodsForEmail: () => rU,
          getAdditionalUserInfo: () => Hd,
          getAuth: () => kA,
          getIdToken: () => Wm,
          getIdTokenResult: () => Om,
          getMultiFactorResolver: () => kd,
          getRedirectResult: () => vx,
          inMemoryPersistence: () => PH,
          indexedDBLocalPersistence: () => ed,
          initializeAuth: () => zH,
          initializeRecaptchaConfig: () => dd,
          isSignInWithEmailLink: () => eU,
          linkWithCredential: () => QU,
          linkWithPhoneNumber: () => mx,
          linkWithPopup: () => kx,
          linkWithRedirect: () => cx,
          multiFactor: () => Id,
          onAuthStateChanged: () => Dd,
          onIdTokenChanged: () => xd,
          parseActionCodeURL: () => iH,
          prodErrorMap: () => Rm,
          reauthenticateWithCredential: () => qU,
          reauthenticateWithPhoneNumber: () => Hx,
          reauthenticateWithPopup: () => ax,
          reauthenticateWithRedirect: () => qx,
          reload: () => HH,
          sendEmailVerification: () => gU,
          sendPasswordResetEmail: () => ZU,
          sendSignInLinkToEmail: () => TU,
          setPersistence: () => Ud,
          signInAnonymously: () => aU,
          signInWithCredential: () => KU,
          signInWithCustomToken: () => cU,
          signInWithEmailAndPassword: () => uU,
          signInWithEmailLink: () => SU,
          signInWithPhoneNumber: () => Yd,
          signInWithPopup: () => bx,
          signInWithRedirect: () => Qx,
          signOut: () => Ld,
          unlink: () => IU,
          updateCurrentUser: () => Pd,
          updateEmail: () => VU,
          updatePassword: () => WU,
          updatePhoneNumber: () => dx,
          updateProfile: () => EU,
          useDeviceLanguage: () => Bd,
          verifyBeforeUpdateEmail: () => yU,
          verifyPasswordResetCode: () => zU
        });
        var dm = Um(44697),
          xm = Um(44680);

        function Am(mm, Hm) {
          var Um = {};
          for (var dm in mm) Object.prototype.hasOwnProperty.call(mm, dm) && Hm.indexOf(dm) < 0 && (Um[dm] = mm[dm]);
          if (null != mm && "function" === typeof Object.getOwnPropertySymbols) {
            var xm = 0;
            for (dm = Object.getOwnPropertySymbols(mm); xm < dm.length; xm++) Hm.indexOf(dm[xm]) < 0 && Object.prototype.propertyIsEnumerable.call(mm, dm[xm]) && (Um[dm[xm]] = mm[dm[xm]])
          }
          return Um
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Dm = Um(44706),
          Bm = Um(44689);
        const Pm = {
            PHONE: "phone",
            TOTP: "totp"
          },
          Lm = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Fm = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          hm = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          bm = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function am() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const km = function() {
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
          Rm = am,
          lm = new dm.h("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          Im = {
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
          Nm = new Dm.g("@firebase/auth");

        function sm(mm) {
          if (Nm.logLevel <= Dm.d.ERROR) {
            for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
            Nm.error(`Auth (${xm.e}): ${mm}`, ...Um)
          }
        }

        function pm(mm) {
          for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
          throw qm(mm, ...Um)
        }

        function Mm(mm) {
          for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
          return qm(mm, ...Um)
        }

        function Km(mm, Hm, Um) {
          const xm = Object.assign(Object.assign({}, Rm()), {
            [Hm]: Um
          });
          return new dm.h("auth", "Firebase", xm).create(Hm, {
            appName: mm.name
          })
        }

        function Qm(mm, Hm, Um) {
          if (!(Hm instanceof Um)) throw Um.name !== Hm.constructor.name && pm(mm, "argument-error"), Km(mm, "argument-error", `Type of ${Hm.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function qm(mm) {
          for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
          if ("string" !== typeof mm) {
            const Hm = Um[0],
              dm = [...Um.slice(1)];
            return dm[0] && (dm[0].appName = mm.name), mm._errorFactory.create(Hm, ...dm)
          }
          return lm.create(mm, ...Um)
        }

        function cm(mm, Hm) {
          if (!mm) {
            for (var Um = arguments.length, dm = new Array(Um > 2 ? Um - 2 : 0), xm = 2; xm < Um; xm++) dm[xm - 2] = arguments[xm];
            throw qm(Hm, ...dm)
          }
        }

        function Xm(mm) {
          const Hm = "INTERNAL ASSERTION FAILED: " + mm;
          throw sm(Hm), new Error(Hm)
        }

        function tm(mm, Hm) {
          mm || Xm(Hm)
        }

        function jm() {
          var mm;
          return "undefined" !== typeof self && (null === (mm = self.location) || void 0 === mm ? void 0 : mm.href) || ""
        }

        function Zm() {
          return "http:" === Cm() || "https:" === Cm()
        }

        function Cm() {
          var mm;
          return "undefined" !== typeof self && (null === (mm = self.location) || void 0 === mm ? void 0 : mm.protocol) || null
        }
        class nm {
          constructor(mm, Hm) {
            this.shortDelay = mm, this.longDelay = Hm, tm(Hm > mm, "Short delay should be less than long delay!"), this.isMobile = (0, dm.bb)() || (0, dm.db)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Zm() || (0, dm.R)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function om(mm, Hm) {
          tm(mm.emulator, "Emulator should always be set here");
          const {
            url: Um
          } = mm.emulator;
          return Hm ? `${Um}${Hm.startsWith("/")?Hm.slice(1):Hm}` : Um
        }
        class zm {
          static initialize(mm, Hm, Um) {
            this.fetchImpl = mm, Hm && (this.headersImpl = Hm), Um && (this.responseImpl = Um)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Xm("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Xm("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Xm("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Jm = {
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
          um = new nm(3e4, 6e4);

        function Tm(mm, Hm) {
          return mm.tenantId && !Hm.tenantId ? Object.assign(Object.assign({}, Hm), {
            tenantId: mm.tenantId
          }) : Hm
        }
        async function em(mm, Hm, Um, xm) {
          return Sm(mm, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Am = {},
              Dm = {};
            xm && ("GET" === Hm ? Dm = xm : Am = {
              body: JSON.stringify(xm)
            });
            const Bm = (0, dm.gb)(Object.assign({
                key: mm.config.apiKey
              }, Dm)).slice(1),
              Pm = await mm._getAdditionalHeaders();
            return Pm["Content-Type"] = "application/json", mm.languageCode && (Pm["X-Firebase-Locale"] = mm.languageCode), zm.fetch()(gm(mm, mm.config.apiHost, Um, Bm), Object.assign({
              method: Hm,
              headers: Pm,
              referrerPolicy: "no-referrer"
            }, Am))
          }))
        }
        async function Sm(mm, Hm, Um) {
          mm._canInitEmulator = !1;
          const xm = Object.assign(Object.assign({}, Jm), Hm);
          try {
            const Hm = new ym(mm),
              dm = await Promise.race([Um(), Hm.promise]);
            Hm.clearNetworkTimeout();
            const Am = await dm.json();
            if ("needConfirmation" in Am) throw Em(mm, "account-exists-with-different-credential", Am);
            if (dm.ok && !("errorMessage" in Am)) return Am;
            {
              const Hm = dm.ok ? Am.errorMessage : Am.error.message,
                [Um, Dm] = Hm.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === Um) throw Em(mm, "credential-already-in-use", Am);
              if ("EMAIL_EXISTS" === Um) throw Em(mm, "email-already-in-use", Am);
              if ("USER_DISABLED" === Um) throw Em(mm, "user-disabled", Am);
              const Bm = xm[Um] || Um.toLowerCase().replace(/[_\s]+/g, "-");
              if (Dm) throw Km(mm, Bm, Dm);
              pm(mm, Bm)
            }
          } catch (Am) {
            if (Am instanceof dm.l) throw Am;
            pm(mm, "network-request-failed", {
              message: String(Am)
            })
          }
        }
        async function rm(mm, Hm, Um, dm) {
          let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Am = await em(mm, Hm, Um, dm, xm);
          return "mfaPendingCredential" in Am && pm(mm, "multi-factor-auth-required", {
            _serverResponse: Am
          }), Am
        }

        function gm(mm, Hm, Um, dm) {
          const xm = `${Hm}${Um}?${dm}`;
          return mm.config.emulator ? om(mm.config, xm) : `${mm.config.apiScheme}://${xm}`
        }
        class ym {
          constructor(mm) {
            this.auth = mm, this.timer = null, this.promise = new Promise(((mm, Hm) => {
              this.timer = setTimeout((() => Hm(Mm(this.auth, "network-request-failed"))), um.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function Em(mm, Hm, Um) {
          const dm = {
            appName: mm.name
          };
          Um.email && (dm.email = Um.email), Um.phoneNumber && (dm.phoneNumber = Um.phoneNumber);
          const xm = Mm(mm, Hm, dm);
          return xm.customData._tokenResponse = Um, xm
        }

        function Vm(mm) {
          if (mm) try {
            const Hm = new Date(Number(mm));
            if (!isNaN(Hm.getTime())) return Hm.toUTCString()
          } catch (Hm) {}
        }

        function Wm(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, dm.P)(mm).getIdToken(Hm)
        }
        async function Om(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const Um = (0, dm.P)(mm),
            xm = await Um.getIdToken(Hm),
            Am = Gm(xm);
          cm(Am && Am.exp && Am.auth_time && Am.iat, Um.auth, "internal-error");
          const Dm = "object" === typeof Am.firebase ? Am.firebase : void 0,
            Bm = null === Dm || void 0 === Dm ? void 0 : Dm.sign_in_provider;
          return {
            claims: Am,
            token: xm,
            authTime: Vm(fm(Am.auth_time)),
            issuedAtTime: Vm(fm(Am.iat)),
            expirationTime: Vm(fm(Am.exp)),
            signInProvider: Bm || null,
            signInSecondFactor: (null === Dm || void 0 === Dm ? void 0 : Dm.sign_in_second_factor) || null
          }
        }

        function fm(mm) {
          return 1e3 * Number(mm)
        }

        function Gm(mm) {
          const [Hm, Um, xm] = mm.split(".");
          if (void 0 === Hm || void 0 === Um || void 0 === xm) return sm("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const mm = (0, dm.q)(Um);
            return mm ? JSON.parse(mm) : (sm("Failed to decode base64 JWT payload"), null)
          } catch (Am) {
            return sm("Caught error parsing JWT payload as JSON", null === Am || void 0 === Am ? void 0 : Am.toString()), null
          }
        }
        async function wm(mm, Hm) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Hm;
          try {
            return await Hm
          } catch (Um) {
            throw Um instanceof dm.l && function(mm) {
              let {
                code: Hm
              } = mm;
              return "auth/user-disabled" === Hm || "auth/user-token-expired" === Hm
            }(Um) && mm.auth.currentUser === mm && await mm.auth.signOut(), Um
          }
        }
        class Ym {
          constructor(mm) {
            this.user = mm, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(mm) {
            var Hm;
            if (mm) {
              const mm = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), mm
            } {
              this.errorBackoff = 3e4;
              const mm = (null !== (Hm = this.user.stsTokenManager.expirationTime) && void 0 !== Hm ? Hm : 0) - Date.now() - 3e5;
              return Math.max(0, mm)
            }
          }
          schedule() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const Hm = this.getInterval(mm);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), Hm)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (mm) {
              return void("auth/network-request-failed" === (null === mm || void 0 === mm ? void 0 : mm.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class im {
          constructor(mm, Hm) {
            this.createdAt = mm, this.lastLoginAt = Hm, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Vm(this.lastLoginAt), this.creationTime = Vm(this.createdAt)
          }
          _copy(mm) {
            this.createdAt = mm.createdAt, this.lastLoginAt = mm.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function mH(mm) {
          var Hm;
          const Um = mm.auth,
            dm = await mm.getIdToken(),
            xm = await wm(mm, async function(mm, Hm) {
              return em(mm, "POST", "/v1/accounts:lookup", Hm)
            }(Um, {
              idToken: dm
            }));
          cm(null === xm || void 0 === xm ? void 0 : xm.users.length, Um, "internal-error");
          const Dm = xm.users[0];
          mm._notifyReloadListener(Dm);
          const Bm = (null === (Hm = Dm.providerUserInfo) || void 0 === Hm ? void 0 : Hm.length) ? Dm.providerUserInfo.map((mm => {
            var {
              providerId: Hm
            } = mm, Um = Am(mm, ["providerId"]);
            return {
              providerId: Hm,
              uid: Um.rawId || "",
              displayName: Um.displayName || null,
              email: Um.email || null,
              phoneNumber: Um.phoneNumber || null,
              photoURL: Um.photoUrl || null
            }
          })) : [];
          const Pm = (Lm = mm.providerData, Fm = Bm, [...Lm.filter((mm => !Fm.some((Hm => Hm.providerId === mm.providerId)))), ...Fm]);
          var Lm, Fm;
          const hm = mm.isAnonymous,
            bm = !(mm.email && Dm.passwordHash) && !(null === Pm || void 0 === Pm ? void 0 : Pm.length),
            am = !!hm && bm,
            km = {
              uid: Dm.localId,
              displayName: Dm.displayName || null,
              photoURL: Dm.photoUrl || null,
              email: Dm.email || null,
              emailVerified: Dm.emailVerified || !1,
              phoneNumber: Dm.phoneNumber || null,
              tenantId: Dm.tenantId || null,
              providerData: Pm,
              metadata: new im(Dm.createdAt, Dm.lastLoginAt),
              isAnonymous: am
            };
          Object.assign(mm, km)
        }
        async function HH(mm) {
          const Hm = (0, dm.P)(mm);
          await mH(Hm), await Hm.auth._persistUserIfCurrent(Hm), Hm.auth._notifyListenersIfCurrent(Hm)
        }
        class UH {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(mm) {
            cm(mm.idToken, "internal-error"), cm("undefined" !== typeof mm.idToken, "internal-error"), cm("undefined" !== typeof mm.refreshToken, "internal-error");
            const Hm = "expiresIn" in mm && "undefined" !== typeof mm.expiresIn ? Number(mm.expiresIn) : function(mm) {
              const Hm = Gm(mm);
              return cm(Hm, "internal-error"), cm("undefined" !== typeof Hm.exp, "internal-error"), cm("undefined" !== typeof Hm.iat, "internal-error"), Number(Hm.exp) - Number(Hm.iat)
            }(mm.idToken);
            this.updateTokensAndExpiration(mm.idToken, mm.refreshToken, Hm)
          }
          async getToken(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return cm(!this.accessToken || this.refreshToken, mm, "user-token-expired"), Hm || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(mm, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(mm, Hm) {
            const {
              accessToken: Um,
              refreshToken: xm,
              expiresIn: Am
            } = await async function(mm, Hm) {
              const Um = await Sm(mm, {}, (async () => {
                const Um = (0, dm.gb)({
                    grant_type: "refresh_token",
                    refresh_token: Hm
                  }).slice(1),
                  {
                    tokenApiHost: xm,
                    apiKey: Am
                  } = mm.config,
                  Dm = gm(mm, xm, "/v1/token", `key=${Am}`),
                  Bm = await mm._getAdditionalHeaders();
                return Bm["Content-Type"] = "application/x-www-form-urlencoded", zm.fetch()(Dm, {
                  method: "POST",
                  headers: Bm,
                  body: Um
                })
              }));
              return {
                accessToken: Um.access_token,
                expiresIn: Um.expires_in,
                refreshToken: Um.refresh_token
              }
            }(mm, Hm);
            this.updateTokensAndExpiration(Um, xm, Number(Am))
          }
          updateTokensAndExpiration(mm, Hm, Um) {
            this.refreshToken = Hm || null, this.accessToken = mm || null, this.expirationTime = Date.now() + 1e3 * Um
          }
          static fromJSON(mm, Hm) {
            const {
              refreshToken: Um,
              accessToken: dm,
              expirationTime: xm
            } = Hm, Am = new UH;
            return Um && (cm("string" === typeof Um, "internal-error", {
              appName: mm
            }), Am.refreshToken = Um), dm && (cm("string" === typeof dm, "internal-error", {
              appName: mm
            }), Am.accessToken = dm), xm && (cm("number" === typeof xm, "internal-error", {
              appName: mm
            }), Am.expirationTime = xm), Am
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(mm) {
            this.accessToken = mm.accessToken, this.refreshToken = mm.refreshToken, this.expirationTime = mm.expirationTime
          }
          _clone() {
            return Object.assign(new UH, this.toJSON())
          }
          _performRefresh() {
            return Xm("not implemented")
          }
        }

        function dH(mm, Hm) {
          cm("string" === typeof mm || "undefined" === typeof mm, "internal-error", {
            appName: Hm
          })
        }
        class xH {
          constructor(mm) {
            var {
              uid: Hm,
              auth: Um,
              stsTokenManager: dm
            } = mm, xm = Am(mm, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Ym(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Hm, this.auth = Um, this.stsTokenManager = dm, this.accessToken = dm.accessToken, this.displayName = xm.displayName || null, this.email = xm.email || null, this.emailVerified = xm.emailVerified || !1, this.phoneNumber = xm.phoneNumber || null, this.photoURL = xm.photoURL || null, this.isAnonymous = xm.isAnonymous || !1, this.tenantId = xm.tenantId || null, this.providerData = xm.providerData ? [...xm.providerData] : [], this.metadata = new im(xm.createdAt || void 0, xm.lastLoginAt || void 0)
          }
          async getIdToken(mm) {
            const Hm = await wm(this, this.stsTokenManager.getToken(this.auth, mm));
            return cm(Hm, this.auth, "internal-error"), this.accessToken !== Hm && (this.accessToken = Hm, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Hm
          }
          getIdTokenResult(mm) {
            return Om(this, mm)
          }
          reload() {
            return HH(this)
          }
          _assign(mm) {
            this !== mm && (cm(this.uid === mm.uid, this.auth, "internal-error"), this.displayName = mm.displayName, this.photoURL = mm.photoURL, this.email = mm.email, this.emailVerified = mm.emailVerified, this.phoneNumber = mm.phoneNumber, this.isAnonymous = mm.isAnonymous, this.tenantId = mm.tenantId, this.providerData = mm.providerData.map((mm => Object.assign({}, mm))), this.metadata._copy(mm.metadata), this.stsTokenManager._assign(mm.stsTokenManager))
          }
          _clone(mm) {
            const Hm = new xH(Object.assign(Object.assign({}, this), {
              auth: mm,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return Hm.metadata._copy(this.metadata), Hm
          }
          _onReload(mm) {
            cm(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = mm, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(mm) {
            this.reloadListener ? this.reloadListener(mm) : this.reloadUserInfo = mm
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Um = !1;
            mm.idToken && mm.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(mm), Um = !0), Hm && await mH(this), await this.auth._persistUserIfCurrent(this), Um && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const mm = await this.getIdToken();
            return await wm(this, async function(mm, Hm) {
              return em(mm, "POST", "/v1/accounts:delete", Hm)
            }(this.auth, {
              idToken: mm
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
              providerData: this.providerData.map((mm => Object.assign({}, mm))),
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
          static _fromJSON(mm, Hm) {
            var Um, dm, xm, Am, Dm, Bm, Pm, Lm;
            const Fm = null !== (Um = Hm.displayName) && void 0 !== Um ? Um : void 0,
              hm = null !== (dm = Hm.email) && void 0 !== dm ? dm : void 0,
              bm = null !== (xm = Hm.phoneNumber) && void 0 !== xm ? xm : void 0,
              am = null !== (Am = Hm.photoURL) && void 0 !== Am ? Am : void 0,
              km = null !== (Dm = Hm.tenantId) && void 0 !== Dm ? Dm : void 0,
              Rm = null !== (Bm = Hm._redirectEventId) && void 0 !== Bm ? Bm : void 0,
              lm = null !== (Pm = Hm.createdAt) && void 0 !== Pm ? Pm : void 0,
              Im = null !== (Lm = Hm.lastLoginAt) && void 0 !== Lm ? Lm : void 0,
              {
                uid: Nm,
                emailVerified: sm,
                isAnonymous: pm,
                providerData: Mm,
                stsTokenManager: Km
              } = Hm;
            cm(Nm && Km, mm, "internal-error");
            const Qm = UH.fromJSON(this.name, Km);
            cm("string" === typeof Nm, mm, "internal-error"), dH(Fm, mm.name), dH(hm, mm.name), cm("boolean" === typeof sm, mm, "internal-error"), cm("boolean" === typeof pm, mm, "internal-error"), dH(bm, mm.name), dH(am, mm.name), dH(km, mm.name), dH(Rm, mm.name), dH(lm, mm.name), dH(Im, mm.name);
            const qm = new xH({
              uid: Nm,
              auth: mm,
              email: hm,
              emailVerified: sm,
              displayName: Fm,
              isAnonymous: pm,
              photoURL: am,
              phoneNumber: bm,
              tenantId: km,
              stsTokenManager: Qm,
              createdAt: lm,
              lastLoginAt: Im
            });
            return Mm && Array.isArray(Mm) && (qm.providerData = Mm.map((mm => Object.assign({}, mm)))), Rm && (qm._redirectEventId = Rm), qm
          }
          static async _fromIdTokenResponse(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const dm = new UH;
            dm.updateFromServerResponse(Hm);
            const xm = new xH({
              uid: Hm.localId,
              auth: mm,
              stsTokenManager: dm,
              isAnonymous: Um
            });
            return await mH(xm), xm
          }
        }
        const AH = new Map;

        function DH(mm) {
          tm(mm instanceof Function, "Expected a class definition");
          let Hm = AH.get(mm);
          return Hm ? (tm(Hm instanceof mm, "Instance stored in cache mismatched with class"), Hm) : (Hm = new mm, AH.set(mm, Hm), Hm)
        }
        class BH {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(mm, Hm) {
            this.storage[mm] = Hm
          }
          async _get(mm) {
            const Hm = this.storage[mm];
            return void 0 === Hm ? null : Hm
          }
          async _remove(mm) {
            delete this.storage[mm]
          }
          _addListener(mm, Hm) {}
          _removeListener(mm, Hm) {}
        }
        BH.type = "NONE";
        const PH = BH;

        function LH(mm, Hm, Um) {
          return `firebase:${mm}:${Hm}:${Um}`
        }
        class FH {
          constructor(mm, Hm, Um) {
            this.persistence = mm, this.auth = Hm, this.userKey = Um;
            const {
              config: dm,
              name: xm
            } = this.auth;
            this.fullUserKey = LH(this.userKey, dm.apiKey, xm), this.fullPersistenceKey = LH("persistence", dm.apiKey, xm), this.boundEventHandler = Hm._onStorageEvent.bind(Hm), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(mm) {
            return this.persistence._set(this.fullUserKey, mm.toJSON())
          }
          async getCurrentUser() {
            const mm = await this.persistence._get(this.fullUserKey);
            return mm ? xH._fromJSON(this.auth, mm) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(mm) {
            if (this.persistence === mm) return;
            const Hm = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = mm, Hm ? this.setCurrentUser(Hm) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!Hm.length) return new FH(DH(PH), mm, Um);
            const dm = (await Promise.all(Hm.map((async mm => {
              if (await mm._isAvailable()) return mm
            })))).filter((mm => mm));
            let xm = dm[0] || DH(PH);
            const Am = LH(Um, mm.config.apiKey, mm.name);
            let Dm = null;
            for (const Lm of Hm) try {
              const Hm = await Lm._get(Am);
              if (Hm) {
                const Um = xH._fromJSON(mm, Hm);
                Lm !== xm && (Dm = Um), xm = Lm;
                break
              }
            } catch (Pm) {}
            const Bm = dm.filter((mm => mm._shouldAllowMigration));
            return xm._shouldAllowMigration && Bm.length ? (xm = Bm[0], Dm && await xm._set(Am, Dm.toJSON()), await Promise.all(Hm.map((async mm => {
              if (mm !== xm) try {
                await mm._remove(Am)
              } catch (Pm) {}
            }))), new FH(xm, mm, Um)) : new FH(xm, mm, Um)
          }
        }

        function hH(mm) {
          const Hm = mm.toLowerCase();
          if (Hm.includes("opera/") || Hm.includes("opr/") || Hm.includes("opios/")) return "Opera";
          if (RH(Hm)) return "IEMobile";
          if (Hm.includes("msie") || Hm.includes("trident/")) return "IE";
          if (Hm.includes("edge/")) return "Edge";
          if (bH(Hm)) return "Firefox";
          if (Hm.includes("silk/")) return "Silk";
          if (IH(Hm)) return "Blackberry";
          if (NH(Hm)) return "Webos";
          if (aH(Hm)) return "Safari";
          if ((Hm.includes("chrome/") || kH(Hm)) && !Hm.includes("edge/")) return "Chrome";
          if (lH(Hm)) return "Android";
          {
            const Hm = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              Um = mm.match(Hm);
            if (2 === (null === Um || void 0 === Um ? void 0 : Um.length)) return Um[1]
          }
          return "Other"
        }

        function bH() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dm.Q)();
          return /firefox\//i.test(mm)
        }

        function aH() {
          const mm = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dm.Q)()).toLowerCase();
          return mm.includes("safari/") && !mm.includes("chrome/") && !mm.includes("crios/") && !mm.includes("android")
        }

        function kH() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dm.Q)();
          return /crios\//i.test(mm)
        }

        function RH() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dm.Q)();
          return /iemobile/i.test(mm)
        }

        function lH() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dm.Q)();
          return /android/i.test(mm)
        }

        function IH() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dm.Q)();
          return /blackberry/i.test(mm)
        }

        function NH() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dm.Q)();
          return /webos/i.test(mm)
        }

        function sH() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dm.Q)();
          return /iphone|ipad|ipod/i.test(mm) || /macintosh/i.test(mm) && /mobile/i.test(mm)
        }

        function pH() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dm.Q)();
          return sH(mm) || lH(mm) || NH(mm) || IH(mm) || /windows phone/i.test(mm) || RH(mm)
        }

        function MH(mm) {
          let Hm, Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (mm) {
            case "Browser":
              Hm = hH((0, dm.Q)());
              break;
            case "Worker":
              Hm = `${hH((0,dm.Q)())}-${mm}`;
              break;
            default:
              Hm = mm
          }
          const Am = Um.length ? Um.join(",") : "FirebaseCore-web";
          return `${Hm}/JsCore/${xm.e}/${Am}`
        }
        async function KH(mm, Hm) {
          return em(mm, "GET", "/v2/recaptchaConfig", Tm(mm, Hm))
        }

        function QH(mm) {
          return void 0 !== mm && void 0 !== mm.getResponse
        }

        function qH(mm) {
          return void 0 !== mm && void 0 !== mm.enterprise
        }
        class cH {
          constructor(mm) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === mm.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = mm.recaptchaKey.split("/")[3], this.emailPasswordEnabled = mm.recaptchaEnforcementState.some((mm => "EMAIL_PASSWORD_PROVIDER" === mm.provider && "OFF" !== mm.enforcementState))
          }
        }

        function vH(mm) {
          return new Promise(((Hm, Um) => {
            const dm = document.createElement("script");
            dm.setAttribute("src", mm), dm.onload = Hm, dm.onerror = mm => {
                const Hm = Mm("internal-error");
                Hm.customData = mm, Um(Hm)
              }, dm.type = "text/javascript", dm.charset = "UTF-8",
              function() {
                var mm, Hm;
                return null !== (Hm = null === (mm = document.getElementsByTagName("head")) || void 0 === mm ? void 0 : mm[0]) && void 0 !== Hm ? Hm : document
              }().appendChild(dm)
          }))
        }

        function XH(mm) {
          return `__${mm}${Math.floor(1e6*Math.random())}`
        }
        class tH {
          constructor(mm) {
            this.type = "recaptcha-enterprise", this.auth = nH(mm)
          }
          async verify() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function Um(Hm, Um, dm) {
              const xm = window.grecaptcha;
              qH(xm) ? xm.enterprise.ready((() => {
                xm.enterprise.execute(Hm, {
                  action: mm
                }).then((mm => {
                  Um(mm)
                })).catch((() => {
                  Um("NO_RECAPTCHA")
                }))
              })) : dm(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((mm, dm) => {
              (async function(mm) {
                if (!Hm) {
                  if (null == mm.tenantId && null != mm._agentRecaptchaConfig) return mm._agentRecaptchaConfig.siteKey;
                  if (null != mm.tenantId && void 0 !== mm._tenantRecaptchaConfigs[mm.tenantId]) return mm._tenantRecaptchaConfigs[mm.tenantId].siteKey
                }
                return new Promise((async (Hm, Um) => {
                  KH(mm, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((dm => {
                    if (void 0 !== dm.recaptchaKey) {
                      const Um = new cH(dm);
                      return null == mm.tenantId ? mm._agentRecaptchaConfig = Um : mm._tenantRecaptchaConfigs[mm.tenantId] = Um, Hm(Um.siteKey)
                    }
                    Um(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((mm => {
                    Um(mm)
                  }))
                }))
              })(this.auth).then((xm => {
                if (!Hm && qH(window.grecaptcha)) Um(xm, mm, dm);
                else {
                  if ("undefined" === typeof window) return void dm(new Error("RecaptchaVerifier is only supported in browser"));
                  vH("https://www.google.com/recaptcha/enterprise.js?render=" + xm).then((() => {
                    Um(xm, mm, dm)
                  })).catch((mm => {
                    dm(mm)
                  }))
                }
              })).catch((mm => {
                dm(mm)
              }))
            }))
          }
        }
        async function jH(mm, Hm, Um) {
          let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const xm = new tH(mm);
          let Am;
          try {
            Am = await xm.verify(Um)
          } catch (Bm) {
            Am = await xm.verify(Um, !0)
          }
          const Dm = Object.assign({}, Hm);
          return dm ? Object.assign(Dm, {
            captchaResp: Am
          }) : Object.assign(Dm, {
            captchaResponse: Am
          }), Object.assign(Dm, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Dm, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Dm
        }
        class ZH {
          constructor(mm) {
            this.auth = mm, this.queue = []
          }
          pushCallback(mm, Hm) {
            const Um = Hm => new Promise(((Um, dm) => {
              try {
                Um(mm(Hm))
              } catch (xm) {
                dm(xm)
              }
            }));
            Um.onAbort = Hm, this.queue.push(Um);
            const dm = this.queue.length - 1;
            return () => {
              this.queue[dm] = () => Promise.resolve()
            }
          }
          async runMiddleware(mm) {
            if (this.auth.currentUser === mm) return;
            const Hm = [];
            try {
              for (const Um of this.queue) await Um(mm), Um.onAbort && Hm.push(Um.onAbort)
            } catch (Um) {
              Hm.reverse();
              for (const mm of Hm) try {
                mm()
              } catch (dm) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === Um || void 0 === Um ? void 0 : Um.message
              })
            }
          }
        }
        class CH {
          constructor(mm, Hm, Um, dm) {
            this.app = mm, this.heartbeatServiceProvider = Hm, this.appCheckServiceProvider = Um, this.config = dm, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new oH(this), this.idTokenSubscription = new oH(this), this.beforeStateQueue = new ZH(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = lm, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = mm.name, this.clientVersion = dm.sdkClientVersion
          }
          _initializeWithPersistence(mm, Hm) {
            return Hm && (this._popupRedirectResolver = DH(Hm)), this._initializationPromise = this.queue((async () => {
              var Um, dm;
              if (!this._deleted && (this.persistenceManager = await FH.create(this, mm), !this._deleted)) {
                if (null === (Um = this._popupRedirectResolver) || void 0 === Um ? void 0 : Um._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (xm) {}
                await this.initializeCurrentUser(Hm), this.lastNotifiedUid = (null === (dm = this.currentUser) || void 0 === dm ? void 0 : dm.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const mm = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || mm ? this.currentUser && mm && this.currentUser.uid === mm.uid ? (this._currentUser._assign(mm), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(mm, !0) : void 0
          }
          async initializeCurrentUser(mm) {
            var Hm;
            const Um = await this.assertedPersistence.getCurrentUser();
            let dm = Um,
              xm = !1;
            if (mm && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const Um = null === (Hm = this.redirectUser) || void 0 === Hm ? void 0 : Hm._redirectEventId,
                Am = null === dm || void 0 === dm ? void 0 : dm._redirectEventId,
                Dm = await this.tryRedirectSignIn(mm);
              Um && Um !== Am || !(null === Dm || void 0 === Dm ? void 0 : Dm.user) || (dm = Dm.user, xm = !0)
            }
            if (!dm) return this.directlySetCurrentUser(null);
            if (!dm._redirectEventId) {
              if (xm) try {
                await this.beforeStateQueue.runMiddleware(dm)
              } catch (Am) {
                dm = Um, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Am)))
              }
              return dm ? this.reloadAndSetCurrentUserOrClear(dm) : this.directlySetCurrentUser(null)
            }
            return cm(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === dm._redirectEventId ? this.directlySetCurrentUser(dm) : this.reloadAndSetCurrentUserOrClear(dm)
          }
          async tryRedirectSignIn(mm) {
            let Hm = null;
            try {
              Hm = await this._popupRedirectResolver._completeRedirectFn(this, mm, !0)
            } catch (Um) {
              await this._setRedirectUser(null)
            }
            return Hm
          }
          async reloadAndSetCurrentUserOrClear(mm) {
            try {
              await mH(mm)
            } catch (Hm) {
              if ("auth/network-request-failed" !== (null === Hm || void 0 === Hm ? void 0 : Hm.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(mm)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const mm = navigator;
              return mm.languages && mm.languages[0] || mm.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(mm) {
            const Hm = mm ? (0, dm.P)(mm) : null;
            return Hm && cm(Hm.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Hm && Hm._clone(this))
          }
          async _updateCurrentUser(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return mm && cm(this.tenantId === mm.tenantId, this, "tenant-id-mismatch"), Hm || await this.beforeStateQueue.runMiddleware(mm), this.queue((async () => {
              await this.directlySetCurrentUser(mm), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(mm) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(DH(mm))
            }))
          }
          async initializeRecaptchaConfig() {
            const mm = await KH(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              Hm = new cH(mm);
            if (null == this.tenantId ? this._agentRecaptchaConfig = Hm : this._tenantRecaptchaConfigs[this.tenantId] = Hm, Hm.emailPasswordEnabled) {
              new tH(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(mm) {
            this._errorFactory = new dm.h("auth", "Firebase", mm())
          }
          onAuthStateChanged(mm, Hm, Um) {
            return this.registerStateListener(this.authStateSubscription, mm, Hm, Um)
          }
          beforeAuthStateChanged(mm, Hm) {
            return this.beforeStateQueue.pushCallback(mm, Hm)
          }
          onIdTokenChanged(mm, Hm, Um) {
            return this.registerStateListener(this.idTokenSubscription, mm, Hm, Um)
          }
          toJSON() {
            var mm;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (mm = this._currentUser) || void 0 === mm ? void 0 : mm.toJSON()
            }
          }
          async _setRedirectUser(mm, Hm) {
            const Um = await this.getOrInitRedirectPersistenceManager(Hm);
            return null === mm ? Um.removeCurrentUser() : Um.setCurrentUser(mm)
          }
          async getOrInitRedirectPersistenceManager(mm) {
            if (!this.redirectPersistenceManager) {
              const Hm = mm && DH(mm) || this._popupRedirectResolver;
              cm(Hm, this, "argument-error"), this.redirectPersistenceManager = await FH.create(this, [DH(Hm._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(mm) {
            var Hm, Um;
            return this._isInitialized && await this.queue((async () => {})), (null === (Hm = this._currentUser) || void 0 === Hm ? void 0 : Hm._redirectEventId) === mm ? this._currentUser : (null === (Um = this.redirectUser) || void 0 === Um ? void 0 : Um._redirectEventId) === mm ? this.redirectUser : null
          }
          async _persistUserIfCurrent(mm) {
            if (mm === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(mm)))
          }
          _notifyListenersIfCurrent(mm) {
            mm === this.currentUser && this.notifyAuthListeners()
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
            var mm, Hm;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const Um = null !== (Hm = null === (mm = this.currentUser) || void 0 === mm ? void 0 : mm.uid) && void 0 !== Hm ? Hm : null;
            this.lastNotifiedUid !== Um && (this.lastNotifiedUid = Um, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(mm, Hm, Um, dm) {
            if (this._deleted) return () => {};
            const xm = "function" === typeof Hm ? Hm : Hm.next.bind(Hm),
              Am = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return cm(Am, this, "internal-error"), Am.then((() => xm(this.currentUser))), "function" === typeof Hm ? mm.addObserver(Hm, Um, dm) : mm.addObserver(Hm)
          }
          async directlySetCurrentUser(mm) {
            this.currentUser && this.currentUser !== mm && this._currentUser._stopProactiveRefresh(), mm && this.isProactiveRefreshEnabled && mm._startProactiveRefresh(), this.currentUser = mm, mm ? await this.assertedPersistence.setCurrentUser(mm) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(mm) {
            return this.operations = this.operations.then(mm, mm), this.operations
          }
          get assertedPersistence() {
            return cm(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(mm) {
            mm && !this.frameworks.includes(mm) && (this.frameworks.push(mm), this.frameworks.sort(), this.clientVersion = MH(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var mm;
            const Hm = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (Hm["X-Firebase-gmpid"] = this.app.options.appId);
            const Um = await (null === (mm = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === mm ? void 0 : mm.getHeartbeatsHeader());
            Um && (Hm["X-Firebase-Client"] = Um);
            const dm = await this._getAppCheckToken();
            return dm && (Hm["X-Firebase-AppCheck"] = dm), Hm
          }
          async _getAppCheckToken() {
            var mm;
            const Hm = await (null === (mm = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === mm ? void 0 : mm.getToken());
            return (null === Hm || void 0 === Hm ? void 0 : Hm.error) && function(mm) {
              if (Nm.logLevel <= Dm.d.WARN) {
                for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
                Nm.warn(`Auth (${xm.e}): ${mm}`, ...Um)
              }
            }(`Error while retrieving App Check token: ${Hm.error}`), null === Hm || void 0 === Hm ? void 0 : Hm.token
          }
        }

        function nH(mm) {
          return (0, dm.P)(mm)
        }
        class oH {
          constructor(mm) {
            this.auth = mm, this.observer = null, this.addObserver = (0, dm.x)((mm => this.observer = mm))
          }
          get next() {
            return cm(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function zH(mm, Hm) {
          const Um = (0, xm.u)(mm, "auth");
          if (Um.isInitialized()) {
            const mm = Um.getImmediate(),
              xm = Um.getOptions();
            if ((0, dm.A)(xm, null !== Hm && void 0 !== Hm ? Hm : {})) return mm;
            pm(mm, "already-initialized")
          }
          return Um.initialize({
            options: Hm
          })
        }

        function JH(mm, Hm, Um) {
          const dm = nH(mm);
          cm(dm._canInitEmulator, dm, "emulator-config-failed"), cm(/^https?:\/\//.test(Hm), dm, "invalid-emulator-scheme");
          const xm = !!(null === Um || void 0 === Um ? void 0 : Um.disableWarnings),
            Am = uH(Hm),
            {
              host: Dm,
              port: Bm
            } = function(mm) {
              const Hm = uH(mm),
                Um = /(\/\/)?([^?#/]+)/.exec(mm.substr(Hm.length));
              if (!Um) return {
                host: "",
                port: null
              };
              const dm = Um[2].split("@").pop() || "",
                xm = /^(\[[^\]]+\])(:|$)/.exec(dm);
              if (xm) {
                const mm = xm[1];
                return {
                  host: mm,
                  port: TH(dm.substr(mm.length + 1))
                }
              } {
                const [mm, Hm] = dm.split(":");
                return {
                  host: mm,
                  port: TH(Hm)
                }
              }
            }(Hm),
            Pm = null === Bm ? "" : `:${Bm}`;
          dm.config.emulator = {
            url: `${Am}//${Dm}${Pm}/`
          }, dm.settings.appVerificationDisabledForTesting = !0, dm.emulatorConfig = Object.freeze({
            host: Dm,
            port: Bm,
            protocol: Am.replace(":", ""),
            options: Object.freeze({
              disableWarnings: xm
            })
          }), xm || function() {
            function mm() {
              const mm = document.createElement("p"),
                Hm = mm.style;
              mm.innerText = "Running in emulator mode. Do not use with production credentials.", Hm.position = "fixed", Hm.width = "100%", Hm.backgroundColor = "#ffffff", Hm.border = ".1em solid #000000", Hm.color = "#b50000", Hm.bottom = "0px", Hm.left = "0px", Hm.margin = "0px", Hm.zIndex = "10000", Hm.textAlign = "center", mm.classList.add("firebase-emulator-warning"), document.body.appendChild(mm)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", mm) : mm())
          }()
        }

        function uH(mm) {
          const Hm = mm.indexOf(":");
          return Hm < 0 ? "" : mm.substr(0, Hm + 1)
        }

        function TH(mm) {
          if (!mm) return null;
          const Hm = Number(mm);
          return isNaN(Hm) ? null : Hm
        }
        class eH {
          constructor(mm, Hm) {
            this.providerId = mm, this.signInMethod = Hm
          }
          toJSON() {
            return Xm("not implemented")
          }
          _getIdTokenResponse(mm) {
            return Xm("not implemented")
          }
          _linkToIdToken(mm, Hm) {
            return Xm("not implemented")
          }
          _getReauthenticationResolver(mm) {
            return Xm("not implemented")
          }
        }
        async function SH(mm, Hm) {
          return em(mm, "POST", "/v1/accounts:resetPassword", Tm(mm, Hm))
        }
        async function rH(mm, Hm) {
          return em(mm, "POST", "/v1/accounts:update", Hm)
        }
        async function gH(mm, Hm) {
          return rm(mm, "POST", "/v1/accounts:signInWithPassword", Tm(mm, Hm))
        }
        async function yH(mm, Hm) {
          return em(mm, "POST", "/v1/accounts:sendOobCode", Tm(mm, Hm))
        }
        async function EH(mm, Hm) {
          return yH(mm, Hm)
        }
        async function VH(mm, Hm) {
          return yH(mm, Hm)
        }
        class WH extends eH {
          constructor(mm, Hm, Um) {
            let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", Um), this._email = mm, this._password = Hm, this._tenantId = dm
          }
          static _fromEmailAndPassword(mm, Hm) {
            return new WH(mm, Hm, "password")
          }
          static _fromEmailAndCode(mm, Hm) {
            return new WH(mm, Hm, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(mm) {
            const Hm = "string" === typeof mm ? JSON.parse(mm) : mm;
            if ((null === Hm || void 0 === Hm ? void 0 : Hm.email) && (null === Hm || void 0 === Hm ? void 0 : Hm.password)) {
              if ("password" === Hm.signInMethod) return this._fromEmailAndPassword(Hm.email, Hm.password);
              if ("emailLink" === Hm.signInMethod) return this._fromEmailAndCode(Hm.email, Hm.password, Hm.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(mm) {
            var Hm;
            switch (this.signInMethod) {
              case "password":
                const Um = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (Hm = mm._getRecaptchaConfig()) || void 0 === Hm ? void 0 : Hm.emailPasswordEnabled) {
                  const Hm = await jH(mm, Um, "signInWithPassword");
                  return gH(mm, Hm)
                }
                return gH(mm, Um).catch((async Hm => {
                  if ("auth/missing-recaptcha-token" === Hm.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const Hm = await jH(mm, Um, "signInWithPassword");
                    return gH(mm, Hm)
                  }
                  return Promise.reject(Hm)
                }));
              case "emailLink":
                return async function(mm, Hm) {
                  return rm(mm, "POST", "/v1/accounts:signInWithEmailLink", Tm(mm, Hm))
                }(mm, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                pm(mm, "internal-error")
            }
          }
          async _linkToIdToken(mm, Hm) {
            switch (this.signInMethod) {
              case "password":
                return rH(mm, {
                  idToken: Hm,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(mm, Hm) {
                  return rm(mm, "POST", "/v1/accounts:signInWithEmailLink", Tm(mm, Hm))
                }(mm, {
                  idToken: Hm,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                pm(mm, "internal-error")
            }
          }
          _getReauthenticationResolver(mm) {
            return this._getIdTokenResponse(mm)
          }
        }
        async function OH(mm, Hm) {
          return rm(mm, "POST", "/v1/accounts:signInWithIdp", Tm(mm, Hm))
        }
        class fH extends eH {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(mm) {
            const Hm = new fH(mm.providerId, mm.signInMethod);
            return mm.idToken || mm.accessToken ? (mm.idToken && (Hm.idToken = mm.idToken), mm.accessToken && (Hm.accessToken = mm.accessToken), mm.nonce && !mm.pendingToken && (Hm.nonce = mm.nonce), mm.pendingToken && (Hm.pendingToken = mm.pendingToken)) : mm.oauthToken && mm.oauthTokenSecret ? (Hm.accessToken = mm.oauthToken, Hm.secret = mm.oauthTokenSecret) : pm("argument-error"), Hm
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
          static fromJSON(mm) {
            const Hm = "string" === typeof mm ? JSON.parse(mm) : mm,
              {
                providerId: Um,
                signInMethod: dm
              } = Hm,
              xm = Am(Hm, ["providerId", "signInMethod"]);
            if (!Um || !dm) return null;
            const Dm = new fH(Um, dm);
            return Dm.idToken = xm.idToken || void 0, Dm.accessToken = xm.accessToken || void 0, Dm.secret = xm.secret, Dm.nonce = xm.nonce, Dm.pendingToken = xm.pendingToken || null, Dm
          }
          _getIdTokenResponse(mm) {
            return OH(mm, this.buildRequest())
          }
          _linkToIdToken(mm, Hm) {
            const Um = this.buildRequest();
            return Um.idToken = Hm, OH(mm, Um)
          }
          _getReauthenticationResolver(mm) {
            const Hm = this.buildRequest();
            return Hm.autoCreate = !1, OH(mm, Hm)
          }
          buildRequest() {
            const mm = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) mm.pendingToken = this.pendingToken;
            else {
              const Hm = {};
              this.idToken && (Hm.id_token = this.idToken), this.accessToken && (Hm.access_token = this.accessToken), this.secret && (Hm.oauth_token_secret = this.secret), Hm.providerId = this.providerId, this.nonce && !this.pendingToken && (Hm.nonce = this.nonce), mm.postBody = (0, dm.gb)(Hm)
            }
            return mm
          }
        }
        const GH = {
          USER_NOT_FOUND: "user-not-found"
        };
        class wH extends eH {
          constructor(mm) {
            super("phone", "phone"), this.params = mm
          }
          static _fromVerification(mm, Hm) {
            return new wH({
              verificationId: mm,
              verificationCode: Hm
            })
          }
          static _fromTokenResponse(mm, Hm) {
            return new wH({
              phoneNumber: mm,
              temporaryProof: Hm
            })
          }
          _getIdTokenResponse(mm) {
            return async function(mm, Hm) {
              return rm(mm, "POST", "/v1/accounts:signInWithPhoneNumber", Tm(mm, Hm))
            }(mm, this._makeVerificationRequest())
          }
          _linkToIdToken(mm, Hm) {
            return async function(mm, Hm) {
              const Um = await rm(mm, "POST", "/v1/accounts:signInWithPhoneNumber", Tm(mm, Hm));
              if (Um.temporaryProof) throw Em(mm, "account-exists-with-different-credential", Um);
              return Um
            }(mm, Object.assign({
              idToken: Hm
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(mm) {
            return async function(mm, Hm) {
              return rm(mm, "POST", "/v1/accounts:signInWithPhoneNumber", Tm(mm, Object.assign(Object.assign({}, Hm), {
                operation: "REAUTH"
              })), GH)
            }(mm, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: mm,
              phoneNumber: Hm,
              verificationId: Um,
              verificationCode: dm
            } = this.params;
            return mm && Hm ? {
              temporaryProof: mm,
              phoneNumber: Hm
            } : {
              sessionInfo: Um,
              code: dm
            }
          }
          toJSON() {
            const mm = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (mm.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (mm.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (mm.verificationCode = this.params.verificationCode), this.params.verificationId && (mm.verificationId = this.params.verificationId), mm
          }
          static fromJSON(mm) {
            "string" === typeof mm && (mm = JSON.parse(mm));
            const {
              verificationId: Hm,
              verificationCode: Um,
              phoneNumber: dm,
              temporaryProof: xm
            } = mm;
            return Um || Hm || dm || xm ? new wH({
              verificationId: Hm,
              verificationCode: Um,
              phoneNumber: dm,
              temporaryProof: xm
            }) : null
          }
        }
        class YH {
          constructor(mm) {
            var Hm, Um, xm, Am, Dm, Bm;
            const Pm = (0, dm.eb)((0, dm.E)(mm)),
              Lm = null !== (Hm = Pm.apiKey) && void 0 !== Hm ? Hm : null,
              Fm = null !== (Um = Pm.oobCode) && void 0 !== Um ? Um : null,
              hm = function(mm) {
                switch (mm) {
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
              }(null !== (xm = Pm.mode) && void 0 !== xm ? xm : null);
            cm(Lm && Fm && hm, "argument-error"), this.apiKey = Lm, this.operation = hm, this.code = Fm, this.continueUrl = null !== (Am = Pm.continueUrl) && void 0 !== Am ? Am : null, this.languageCode = null !== (Dm = Pm.languageCode) && void 0 !== Dm ? Dm : null, this.tenantId = null !== (Bm = Pm.tenantId) && void 0 !== Bm ? Bm : null
          }
          static parseLink(mm) {
            const Hm = function(mm) {
              const Hm = (0, dm.eb)((0, dm.E)(mm)).link,
                Um = Hm ? (0, dm.eb)((0, dm.E)(Hm)).deep_link_id : null,
                xm = (0, dm.eb)((0, dm.E)(mm)).deep_link_id;
              return (xm ? (0, dm.eb)((0, dm.E)(xm)).link : null) || xm || Um || Hm || mm
            }(mm);
            try {
              return new YH(Hm)
            } catch (Um) {
              return null
            }
          }
        }

        function iH(mm) {
          return YH.parseLink(mm)
        }
        class mU {
          constructor() {
            this.providerId = mU.PROVIDER_ID
          }
          static credential(mm, Hm) {
            return WH._fromEmailAndPassword(mm, Hm)
          }
          static credentialWithLink(mm, Hm) {
            const Um = YH.parseLink(Hm);
            return cm(Um, "argument-error"), WH._fromEmailAndCode(mm, Um.code, Um.tenantId)
          }
        }
        mU.PROVIDER_ID = "password", mU.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", mU.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class HU {
          constructor(mm) {
            this.providerId = mm, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(mm) {
            this.defaultLanguageCode = mm
          }
          setCustomParameters(mm) {
            return this.customParameters = mm, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class UU extends HU {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(mm) {
            return this.scopes.includes(mm) || this.scopes.push(mm), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class dU extends UU {
          static credentialFromJSON(mm) {
            const Hm = "string" === typeof mm ? JSON.parse(mm) : mm;
            return cm("providerId" in Hm && "signInMethod" in Hm, "argument-error"), fH._fromParams(Hm)
          }
          credential(mm) {
            return this._credential(Object.assign(Object.assign({}, mm), {
              nonce: mm.rawNonce
            }))
          }
          _credential(mm) {
            return cm(mm.idToken || mm.accessToken, "argument-error"), fH._fromParams(Object.assign(Object.assign({}, mm), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(mm) {
            return dU.oauthCredentialFromTaggedObject(mm)
          }
          static credentialFromError(mm) {
            return dU.oauthCredentialFromTaggedObject(mm.customData || {})
          }
          static oauthCredentialFromTaggedObject(mm) {
            let {
              _tokenResponse: Hm
            } = mm;
            if (!Hm) return null;
            const {
              oauthIdToken: Um,
              oauthAccessToken: dm,
              oauthTokenSecret: xm,
              pendingToken: Am,
              nonce: Dm,
              providerId: Bm
            } = Hm;
            if (!dm && !xm && !Um && !Am) return null;
            if (!Bm) return null;
            try {
              return new dU(Bm)._credential({
                idToken: Um,
                accessToken: dm,
                nonce: Dm,
                pendingToken: Am
              })
            } catch (Pm) {
              return null
            }
          }
        }
        class xU extends UU {
          constructor() {
            super("facebook.com")
          }
          static credential(mm) {
            return fH._fromParams({
              providerId: xU.PROVIDER_ID,
              signInMethod: xU.FACEBOOK_SIGN_IN_METHOD,
              accessToken: mm
            })
          }
          static credentialFromResult(mm) {
            return xU.credentialFromTaggedObject(mm)
          }
          static credentialFromError(mm) {
            return xU.credentialFromTaggedObject(mm.customData || {})
          }
          static credentialFromTaggedObject(mm) {
            let {
              _tokenResponse: Hm
            } = mm;
            if (!Hm || !("oauthAccessToken" in Hm)) return null;
            if (!Hm.oauthAccessToken) return null;
            try {
              return xU.credential(Hm.oauthAccessToken)
            } catch (Um) {
              return null
            }
          }
        }
        xU.FACEBOOK_SIGN_IN_METHOD = "facebook.com", xU.PROVIDER_ID = "facebook.com";
        class AU extends UU {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(mm, Hm) {
            return fH._fromParams({
              providerId: AU.PROVIDER_ID,
              signInMethod: AU.GOOGLE_SIGN_IN_METHOD,
              idToken: mm,
              accessToken: Hm
            })
          }
          static credentialFromResult(mm) {
            return AU.credentialFromTaggedObject(mm)
          }
          static credentialFromError(mm) {
            return AU.credentialFromTaggedObject(mm.customData || {})
          }
          static credentialFromTaggedObject(mm) {
            let {
              _tokenResponse: Hm
            } = mm;
            if (!Hm) return null;
            const {
              oauthIdToken: Um,
              oauthAccessToken: dm
            } = Hm;
            if (!Um && !dm) return null;
            try {
              return AU.credential(Um, dm)
            } catch (xm) {
              return null
            }
          }
        }
        AU.GOOGLE_SIGN_IN_METHOD = "google.com", AU.PROVIDER_ID = "google.com";
        class DU extends UU {
          constructor() {
            super("github.com")
          }
          static credential(mm) {
            return fH._fromParams({
              providerId: DU.PROVIDER_ID,
              signInMethod: DU.GITHUB_SIGN_IN_METHOD,
              accessToken: mm
            })
          }
          static credentialFromResult(mm) {
            return DU.credentialFromTaggedObject(mm)
          }
          static credentialFromError(mm) {
            return DU.credentialFromTaggedObject(mm.customData || {})
          }
          static credentialFromTaggedObject(mm) {
            let {
              _tokenResponse: Hm
            } = mm;
            if (!Hm || !("oauthAccessToken" in Hm)) return null;
            if (!Hm.oauthAccessToken) return null;
            try {
              return DU.credential(Hm.oauthAccessToken)
            } catch (Um) {
              return null
            }
          }
        }
        DU.GITHUB_SIGN_IN_METHOD = "github.com", DU.PROVIDER_ID = "github.com";
        class BU extends eH {
          constructor(mm, Hm) {
            super(mm, mm), this.pendingToken = Hm
          }
          _getIdTokenResponse(mm) {
            return OH(mm, this.buildRequest())
          }
          _linkToIdToken(mm, Hm) {
            const Um = this.buildRequest();
            return Um.idToken = Hm, OH(mm, Um)
          }
          _getReauthenticationResolver(mm) {
            const Hm = this.buildRequest();
            return Hm.autoCreate = !1, OH(mm, Hm)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(mm) {
            const Hm = "string" === typeof mm ? JSON.parse(mm) : mm,
              {
                providerId: Um,
                signInMethod: dm,
                pendingToken: xm
              } = Hm;
            return Um && dm && xm && Um === dm ? new BU(Um, xm) : null
          }
          static _create(mm, Hm) {
            return new BU(mm, Hm)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class PU extends HU {
          constructor(mm) {
            cm(mm.startsWith("saml."), "argument-error"), super(mm)
          }
          static credentialFromResult(mm) {
            return PU.samlCredentialFromTaggedObject(mm)
          }
          static credentialFromError(mm) {
            return PU.samlCredentialFromTaggedObject(mm.customData || {})
          }
          static credentialFromJSON(mm) {
            const Hm = BU.fromJSON(mm);
            return cm(Hm, "argument-error"), Hm
          }
          static samlCredentialFromTaggedObject(mm) {
            let {
              _tokenResponse: Hm
            } = mm;
            if (!Hm) return null;
            const {
              pendingToken: Um,
              providerId: dm
            } = Hm;
            if (!Um || !dm) return null;
            try {
              return BU._create(dm, Um)
            } catch (xm) {
              return null
            }
          }
        }
        class LU extends UU {
          constructor() {
            super("twitter.com")
          }
          static credential(mm, Hm) {
            return fH._fromParams({
              providerId: LU.PROVIDER_ID,
              signInMethod: LU.TWITTER_SIGN_IN_METHOD,
              oauthToken: mm,
              oauthTokenSecret: Hm
            })
          }
          static credentialFromResult(mm) {
            return LU.credentialFromTaggedObject(mm)
          }
          static credentialFromError(mm) {
            return LU.credentialFromTaggedObject(mm.customData || {})
          }
          static credentialFromTaggedObject(mm) {
            let {
              _tokenResponse: Hm
            } = mm;
            if (!Hm) return null;
            const {
              oauthAccessToken: Um,
              oauthTokenSecret: dm
            } = Hm;
            if (!Um || !dm) return null;
            try {
              return LU.credential(Um, dm)
            } catch (xm) {
              return null
            }
          }
        }
        async function FU(mm, Hm) {
          return rm(mm, "POST", "/v1/accounts:signUp", Tm(mm, Hm))
        }
        LU.TWITTER_SIGN_IN_METHOD = "twitter.com", LU.PROVIDER_ID = "twitter.com";
        class hU {
          constructor(mm) {
            this.user = mm.user, this.providerId = mm.providerId, this._tokenResponse = mm._tokenResponse, this.operationType = mm.operationType
          }
          static async _fromIdTokenResponse(mm, Hm, Um) {
            let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const xm = await xH._fromIdTokenResponse(mm, Um, dm),
              Am = bU(Um);
            return new hU({
              user: xm,
              providerId: Am,
              _tokenResponse: Um,
              operationType: Hm
            })
          }
          static async _forOperation(mm, Hm, Um) {
            await mm._updateTokensIfNecessary(Um, !0);
            const dm = bU(Um);
            return new hU({
              user: mm,
              providerId: dm,
              _tokenResponse: Um,
              operationType: Hm
            })
          }
        }

        function bU(mm) {
          return mm.providerId ? mm.providerId : "phoneNumber" in mm ? "phone" : null
        }
        async function aU(mm) {
          var Hm;
          const Um = nH(mm);
          if (await Um._initializationPromise, null === (Hm = Um.currentUser) || void 0 === Hm ? void 0 : Hm.isAnonymous) return new hU({
            user: Um.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const dm = await FU(Um, {
              returnSecureToken: !0
            }),
            xm = await hU._fromIdTokenResponse(Um, "signIn", dm, !0);
          return await Um._updateCurrentUser(xm.user), xm
        }
        class kU extends dm.l {
          constructor(mm, Hm, Um, dm) {
            var xm;
            super(Hm.code, Hm.message), this.operationType = Um, this.user = dm, Object.setPrototypeOf(this, kU.prototype), this.customData = {
              appName: mm.name,
              tenantId: null !== (xm = mm.tenantId) && void 0 !== xm ? xm : void 0,
              _serverResponse: Hm.customData._serverResponse,
              operationType: Um
            }
          }
          static _fromErrorAndOperation(mm, Hm, Um, dm) {
            return new kU(mm, Hm, Um, dm)
          }
        }

        function RU(mm, Hm, Um, dm) {
          return ("reauthenticate" === Hm ? Um._getReauthenticationResolver(mm) : Um._getIdTokenResponse(mm)).catch((Um => {
            if ("auth/multi-factor-auth-required" === Um.code) throw kU._fromErrorAndOperation(mm, Um, Hm, dm);
            throw Um
          }))
        }

        function lU(mm) {
          return new Set(mm.map((mm => {
            let {
              providerId: Hm
            } = mm;
            return Hm
          })).filter((mm => !!mm)))
        }
        async function IU(mm, Hm) {
          const Um = (0, dm.P)(mm);
          await sU(!0, Um, Hm);
          const {
            providerUserInfo: xm
          } = await async function(mm, Hm) {
            return em(mm, "POST", "/v1/accounts:update", Hm)
          }(Um.auth, {
            idToken: await Um.getIdToken(),
            deleteProvider: [Hm]
          }), Am = lU(xm || []);
          return Um.providerData = Um.providerData.filter((mm => Am.has(mm.providerId))), Am.has("phone") || (Um.phoneNumber = null), await Um.auth._persistUserIfCurrent(Um), Um
        }
        async function NU(mm, Hm) {
          let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const dm = await wm(mm, Hm._linkToIdToken(mm.auth, await mm.getIdToken()), Um);
          return hU._forOperation(mm, "link", dm)
        }
        async function sU(mm, Hm, Um) {
          await mH(Hm);
          const dm = !1 === mm ? "provider-already-linked" : "no-such-provider";
          cm(lU(Hm.providerData).has(Um) === mm, Hm.auth, dm)
        }
        async function pU(mm, Hm) {
          let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: dm
          } = mm, xm = "reauthenticate";
          try {
            const Am = await wm(mm, RU(dm, xm, Hm, mm), Um);
            cm(Am.idToken, dm, "internal-error");
            const Dm = Gm(Am.idToken);
            cm(Dm, dm, "internal-error");
            const {
              sub: Bm
            } = Dm;
            return cm(mm.uid === Bm, dm, "user-mismatch"), hU._forOperation(mm, xm, Am)
          } catch (Am) {
            throw "auth/user-not-found" === (null === Am || void 0 === Am ? void 0 : Am.code) && pm(dm, "user-mismatch"), Am
          }
        }
        async function MU(mm, Hm) {
          let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const dm = "signIn",
            xm = await RU(mm, dm, Hm),
            Am = await hU._fromIdTokenResponse(mm, dm, xm);
          return Um || await mm._updateCurrentUser(Am.user), Am
        }
        async function KU(mm, Hm) {
          return MU(nH(mm), Hm)
        }
        async function QU(mm, Hm) {
          const Um = (0, dm.P)(mm);
          return await sU(!1, Um, Hm.providerId), NU(Um, Hm)
        }
        async function qU(mm, Hm) {
          return pU((0, dm.P)(mm), Hm)
        }
        async function cU(mm, Hm) {
          const Um = nH(mm),
            dm = await async function(mm, Hm) {
              return rm(mm, "POST", "/v1/accounts:signInWithCustomToken", Tm(mm, Hm))
            }(Um, {
              token: Hm,
              returnSecureToken: !0
            }), xm = await hU._fromIdTokenResponse(Um, "signIn", dm);
          return await Um._updateCurrentUser(xm.user), xm
        }
        class vU {
          constructor(mm, Hm) {
            this.factorId = mm, this.uid = Hm.mfaEnrollmentId, this.enrollmentTime = new Date(Hm.enrolledAt).toUTCString(), this.displayName = Hm.displayName
          }
          static _fromServerResponse(mm, Hm) {
            return "phoneInfo" in Hm ? XU._fromServerResponse(mm, Hm) : "totpInfo" in Hm ? tU._fromServerResponse(mm, Hm) : pm(mm, "internal-error")
          }
        }
        class XU extends vU {
          constructor(mm) {
            super("phone", mm), this.phoneNumber = mm.phoneInfo
          }
          static _fromServerResponse(mm, Hm) {
            return new XU(Hm)
          }
        }
        class tU extends vU {
          constructor(mm) {
            super("totp", mm)
          }
          static _fromServerResponse(mm, Hm) {
            return new tU(Hm)
          }
        }

        function jU(mm, Hm, Um) {
          var dm;
          cm((null === (dm = Um.url) || void 0 === dm ? void 0 : dm.length) > 0, mm, "invalid-continue-uri"), cm("undefined" === typeof Um.dynamicLinkDomain || Um.dynamicLinkDomain.length > 0, mm, "invalid-dynamic-link-domain"), Hm.continueUrl = Um.url, Hm.dynamicLinkDomain = Um.dynamicLinkDomain, Hm.canHandleCodeInApp = Um.handleCodeInApp, Um.iOS && (cm(Um.iOS.bundleId.length > 0, mm, "missing-ios-bundle-id"), Hm.iOSBundleId = Um.iOS.bundleId), Um.android && (cm(Um.android.packageName.length > 0, mm, "missing-android-pkg-name"), Hm.androidInstallApp = Um.android.installApp, Hm.androidMinimumVersionCode = Um.android.minimumVersion, Hm.androidPackageName = Um.android.packageName)
        }
        async function ZU(mm, Hm, Um) {
          var dm;
          const xm = nH(mm),
            Am = {
              requestType: "PASSWORD_RESET",
              email: Hm,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (dm = xm._getRecaptchaConfig()) || void 0 === dm ? void 0 : dm.emailPasswordEnabled) {
            const mm = await jH(xm, Am, "getOobCode", !0);
            Um && jU(xm, mm, Um), await EH(xm, mm)
          } else Um && jU(xm, Am, Um), await EH(xm, Am).catch((async mm => {
            if ("auth/missing-recaptcha-token" !== mm.code) return Promise.reject(mm);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const mm = await jH(xm, Am, "getOobCode", !0);
              Um && jU(xm, mm, Um), await EH(xm, mm)
            }
          }))
        }
        async function CU(mm, Hm, Um) {
          await SH((0, dm.P)(mm), {
            oobCode: Hm,
            newPassword: Um
          })
        }
        async function nU(mm, Hm) {
          await async function(mm, Hm) {
            return em(mm, "POST", "/v1/accounts:update", Tm(mm, Hm))
          }((0, dm.P)(mm), {
            oobCode: Hm
          })
        }
        async function oU(mm, Hm) {
          const Um = (0, dm.P)(mm),
            xm = await SH(Um, {
              oobCode: Hm
            }),
            Am = xm.requestType;
          switch (cm(Am, Um, "internal-error"), Am) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              cm(xm.newEmail, Um, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              cm(xm.mfaInfo, Um, "internal-error");
            default:
              cm(xm.email, Um, "internal-error")
          }
          let Dm = null;
          return xm.mfaInfo && (Dm = vU._fromServerResponse(nH(Um), xm.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === xm.requestType ? xm.newEmail : xm.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === xm.requestType ? xm.email : xm.newEmail) || null,
              multiFactorInfo: Dm
            },
            operation: Am
          }
        }
        async function zU(mm, Hm) {
          const {
            data: Um
          } = await oU((0, dm.P)(mm), Hm);
          return Um.email
        }
        async function JU(mm, Hm, Um) {
          var dm;
          const xm = nH(mm),
            Am = {
              returnSecureToken: !0,
              email: Hm,
              password: Um,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Dm;
          if (null === (dm = xm._getRecaptchaConfig()) || void 0 === dm ? void 0 : dm.emailPasswordEnabled) {
            const mm = await jH(xm, Am, "signUpPassword");
            Dm = FU(xm, mm)
          } else Dm = FU(xm, Am).catch((async mm => {
            if ("auth/missing-recaptcha-token" === mm.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const mm = await jH(xm, Am, "signUpPassword");
              return FU(xm, mm)
            }
            return Promise.reject(mm)
          }));
          const Bm = await Dm.catch((mm => Promise.reject(mm))),
            Pm = await hU._fromIdTokenResponse(xm, "signIn", Bm);
          return await xm._updateCurrentUser(Pm.user), Pm
        }

        function uU(mm, Hm, Um) {
          return KU((0, dm.P)(mm), mU.credential(Hm, Um))
        }
        async function TU(mm, Hm, Um) {
          var dm;
          const xm = nH(mm),
            Am = {
              requestType: "EMAIL_SIGNIN",
              email: Hm,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Dm(mm, Hm) {
            cm(Hm.handleCodeInApp, xm, "argument-error"), Hm && jU(xm, mm, Hm)
          }
          if (null === (dm = xm._getRecaptchaConfig()) || void 0 === dm ? void 0 : dm.emailPasswordEnabled) {
            const mm = await jH(xm, Am, "getOobCode", !0);
            Dm(mm, Um), await VH(xm, mm)
          } else Dm(Am, Um), await VH(xm, Am).catch((async mm => {
            if ("auth/missing-recaptcha-token" !== mm.code) return Promise.reject(mm);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const mm = await jH(xm, Am, "getOobCode", !0);
              Dm(mm, Um), await VH(xm, mm)
            }
          }))
        }

        function eU(mm, Hm) {
          const Um = YH.parseLink(Hm);
          return "EMAIL_SIGNIN" === (null === Um || void 0 === Um ? void 0 : Um.operation)
        }
        async function SU(mm, Hm, Um) {
          const xm = (0, dm.P)(mm),
            Am = mU.credentialWithLink(Hm, Um || jm());
          return cm(Am._tenantId === (xm.tenantId || null), xm, "tenant-id-mismatch"), KU(xm, Am)
        }
        async function rU(mm, Hm) {
          const Um = {
              identifier: Hm,
              continueUri: Zm() ? jm() : "http://localhost"
            },
            {
              signinMethods: xm
            } = await async function(mm, Hm) {
              return em(mm, "POST", "/v1/accounts:createAuthUri", Tm(mm, Hm))
            }((0, dm.P)(mm), Um);
          return xm || []
        }
        async function gU(mm, Hm) {
          const Um = (0, dm.P)(mm),
            xm = {
              requestType: "VERIFY_EMAIL",
              idToken: await mm.getIdToken()
            };
          Hm && jU(Um.auth, xm, Hm);
          const {
            email: Am
          } = await async function(mm, Hm) {
            return yH(mm, Hm)
          }(Um.auth, xm);
          Am !== mm.email && await mm.reload()
        }
        async function yU(mm, Hm, Um) {
          const xm = (0, dm.P)(mm),
            Am = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await mm.getIdToken(),
              newEmail: Hm
            };
          Um && jU(xm.auth, Am, Um);
          const {
            email: Dm
          } = await async function(mm, Hm) {
            return yH(mm, Hm)
          }(xm.auth, Am);
          Dm !== mm.email && await mm.reload()
        }
        async function EU(mm, Hm) {
          let {
            displayName: Um,
            photoURL: xm
          } = Hm;
          if (void 0 === Um && void 0 === xm) return;
          const Am = (0, dm.P)(mm),
            Dm = {
              idToken: await Am.getIdToken(),
              displayName: Um,
              photoUrl: xm,
              returnSecureToken: !0
            },
            Bm = await wm(Am, async function(mm, Hm) {
              return em(mm, "POST", "/v1/accounts:update", Hm)
            }(Am.auth, Dm));
          Am.displayName = Bm.displayName || null, Am.photoURL = Bm.photoUrl || null;
          const Pm = Am.providerData.find((mm => {
            let {
              providerId: Hm
            } = mm;
            return "password" === Hm
          }));
          Pm && (Pm.displayName = Am.displayName, Pm.photoURL = Am.photoURL), await Am._updateTokensIfNecessary(Bm)
        }

        function VU(mm, Hm) {
          return OU((0, dm.P)(mm), Hm, null)
        }

        function WU(mm, Hm) {
          return OU((0, dm.P)(mm), null, Hm)
        }
        async function OU(mm, Hm, Um) {
          const {
            auth: dm
          } = mm, xm = {
            idToken: await mm.getIdToken(),
            returnSecureToken: !0
          };
          Hm && (xm.email = Hm), Um && (xm.password = Um);
          const Am = await wm(mm, rH(dm, xm));
          await mm._updateTokensIfNecessary(Am, !0)
        }
        class fU {
          constructor(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = mm, this.providerId = Hm, this.profile = Um
          }
        }
        class GU extends fU {
          constructor(mm, Hm, Um, dm) {
            super(mm, Hm, Um), this.username = dm
          }
        }
        class wU extends fU {
          constructor(mm, Hm) {
            super(mm, "facebook.com", Hm)
          }
        }
        class YU extends GU {
          constructor(mm, Hm) {
            super(mm, "github.com", Hm, "string" === typeof(null === Hm || void 0 === Hm ? void 0 : Hm.login) ? null === Hm || void 0 === Hm ? void 0 : Hm.login : null)
          }
        }
        class iU extends fU {
          constructor(mm, Hm) {
            super(mm, "google.com", Hm)
          }
        }
        class md extends GU {
          constructor(mm, Hm, Um) {
            super(mm, "twitter.com", Hm, Um)
          }
        }

        function Hd(mm) {
          const {
            user: Hm,
            _tokenResponse: Um
          } = mm;
          return Hm.isAnonymous && !Um ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(mm) {
            var Hm, Um;
            if (!mm) return null;
            const {
              providerId: dm
            } = mm, xm = mm.rawUserInfo ? JSON.parse(mm.rawUserInfo) : {}, Am = mm.isNewUser || "identitytoolkit#SignupNewUserResponse" === mm.kind;
            if (!dm && (null === mm || void 0 === mm ? void 0 : mm.idToken)) {
              const dm = null === (Um = null === (Hm = Gm(mm.idToken)) || void 0 === Hm ? void 0 : Hm.firebase) || void 0 === Um ? void 0 : Um.sign_in_provider;
              if (dm) return new fU(Am, "anonymous" !== dm && "custom" !== dm ? dm : null)
            }
            if (!dm) return null;
            switch (dm) {
              case "facebook.com":
                return new wU(Am, xm);
              case "github.com":
                return new YU(Am, xm);
              case "google.com":
                return new iU(Am, xm);
              case "twitter.com":
                return new md(Am, xm, mm.screenName || null);
              case "custom":
              case "anonymous":
                return new fU(Am, null);
              default:
                return new fU(Am, dm, xm)
            }
          }(Um)
        }

        function Ud(mm, Hm) {
          return (0, dm.P)(mm).setPersistence(Hm)
        }

        function dd(mm) {
          return nH(mm).initializeRecaptchaConfig()
        }

        function xd(mm, Hm, Um, xm) {
          return (0, dm.P)(mm).onIdTokenChanged(Hm, Um, xm)
        }

        function Ad(mm, Hm, Um) {
          return (0, dm.P)(mm).beforeAuthStateChanged(Hm, Um)
        }

        function Dd(mm, Hm, Um, xm) {
          return (0, dm.P)(mm).onAuthStateChanged(Hm, Um, xm)
        }

        function Bd(mm) {
          (0, dm.P)(mm).useDeviceLanguage()
        }

        function Pd(mm, Hm) {
          return (0, dm.P)(mm).updateCurrentUser(Hm)
        }

        function Ld(mm) {
          return (0, dm.P)(mm).signOut()
        }
        async function Fd(mm) {
          return (0, dm.P)(mm).delete()
        }
        class hd {
          constructor(mm, Hm, Um) {
            this.type = mm, this.credential = Hm, this.auth = Um
          }
          static _fromIdtoken(mm, Hm) {
            return new hd("enroll", mm, Hm)
          }
          static _fromMfaPendingCredential(mm) {
            return new hd("signin", mm)
          }
          toJSON() {
            const mm = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [mm]: this.credential
              }
            }
          }
          static fromJSON(mm) {
            var Hm, Um;
            if (null === mm || void 0 === mm ? void 0 : mm.multiFactorSession) {
              if (null === (Hm = mm.multiFactorSession) || void 0 === Hm ? void 0 : Hm.pendingCredential) return hd._fromMfaPendingCredential(mm.multiFactorSession.pendingCredential);
              if (null === (Um = mm.multiFactorSession) || void 0 === Um ? void 0 : Um.idToken) return hd._fromIdtoken(mm.multiFactorSession.idToken)
            }
            return null
          }
        }
        class bd {
          constructor(mm, Hm, Um) {
            this.session = mm, this.hints = Hm, this.signInResolver = Um
          }
          static _fromError(mm, Hm) {
            const Um = nH(mm),
              dm = Hm.customData._serverResponse,
              xm = (dm.mfaInfo || []).map((mm => vU._fromServerResponse(Um, mm)));
            cm(dm.mfaPendingCredential, Um, "internal-error");
            const Am = hd._fromMfaPendingCredential(dm.mfaPendingCredential);
            return new bd(Am, xm, (async mm => {
              const xm = await mm._process(Um, Am);
              delete dm.mfaInfo, delete dm.mfaPendingCredential;
              const Dm = Object.assign(Object.assign({}, dm), {
                idToken: xm.idToken,
                refreshToken: xm.refreshToken
              });
              switch (Hm.operationType) {
                case "signIn":
                  const mm = await hU._fromIdTokenResponse(Um, Hm.operationType, Dm);
                  return await Um._updateCurrentUser(mm.user), mm;
                case "reauthenticate":
                  return cm(Hm.user, Um, "internal-error"), hU._forOperation(Hm.user, Hm.operationType, Dm);
                default:
                  pm(Um, "internal-error")
              }
            }))
          }
          async resolveSignIn(mm) {
            const Hm = mm;
            return this.signInResolver(Hm)
          }
        }

        function kd(mm, Hm) {
          var Um;
          const xm = (0, dm.P)(mm),
            Am = Hm;
          return cm(Hm.customData.operationType, xm, "argument-error"), cm(null === (Um = Am.customData._serverResponse) || void 0 === Um ? void 0 : Um.mfaPendingCredential, xm, "argument-error"), bd._fromError(xm, Am)
        }
        class Rd {
          constructor(mm) {
            this.user = mm, this.enrolledFactors = [], mm._onReload((Hm => {
              Hm.mfaInfo && (this.enrolledFactors = Hm.mfaInfo.map((Hm => vU._fromServerResponse(mm.auth, Hm))))
            }))
          }
          static _fromUser(mm) {
            return new Rd(mm)
          }
          async getSession() {
            return hd._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(mm, Hm) {
            const Um = mm,
              dm = await this.getSession(),
              xm = await wm(this.user, Um._process(this.user.auth, dm, Hm));
            return await this.user._updateTokensIfNecessary(xm), this.user.reload()
          }
          async unenroll(mm) {
            const Hm = "string" === typeof mm ? mm : mm.uid,
              Um = await this.user.getIdToken();
            try {
              const mm = await wm(this.user, (dm = this.user.auth, xm = {
                idToken: Um,
                mfaEnrollmentId: Hm
              }, em(dm, "POST", "/v2/accounts/mfaEnrollment:withdraw", Tm(dm, xm))));
              this.enrolledFactors = this.enrolledFactors.filter((mm => {
                let {
                  uid: Um
                } = mm;
                return Um !== Hm
              })), await this.user._updateTokensIfNecessary(mm), await this.user.reload()
            } catch (Am) {
              throw Am
            }
            var dm, xm
          }
        }
        const ld = new WeakMap;

        function Id(mm) {
          const Hm = (0, dm.P)(mm);
          return ld.has(Hm) || ld.set(Hm, Rd._fromUser(Hm)), ld.get(Hm)
        }
        const Nd = "__sak";
        class sd {
          constructor(mm, Hm) {
            this.storageRetriever = mm, this.type = Hm
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Nd, "1"), this.storage.removeItem(Nd), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (mm) {
              return Promise.resolve(!1)
            }
          }
          _set(mm, Hm) {
            return this.storage.setItem(mm, JSON.stringify(Hm)), Promise.resolve()
          }
          _get(mm) {
            const Hm = this.storage.getItem(mm);
            return Promise.resolve(Hm ? JSON.parse(Hm) : null)
          }
          _remove(mm) {
            return this.storage.removeItem(mm), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class pd extends sd {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (mm, Hm) => this.onStorageEvent(mm, Hm), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const mm = (0, dm.Q)();
              return aH(mm) || sH(mm)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (mm) {
                return !1
              }
            }(), this.fallbackToPolling = pH(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(mm) {
            for (const Hm of Object.keys(this.listeners)) {
              const Um = this.storage.getItem(Hm),
                dm = this.localCache[Hm];
              Um !== dm && mm(Hm, dm, Um)
            }
          }
          onStorageEvent(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!mm.key) return void this.forAllChangedKeys(((mm, Hm, Um) => {
              this.notifyListeners(mm, Um)
            }));
            const Um = mm.key;
            if (Hm ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const dm = this.storage.getItem(Um);
              if (mm.newValue !== dm) null !== mm.newValue ? this.storage.setItem(Um, mm.newValue) : this.storage.removeItem(Um);
              else if (this.localCache[Um] === mm.newValue && !Hm) return
            }
            const xm = () => {
                const mm = this.storage.getItem(Um);
                (Hm || this.localCache[Um] !== mm) && this.notifyListeners(Um, mm)
              },
              Am = this.storage.getItem(Um);
            (0, dm.Z)() && 10 === document.documentMode && Am !== mm.newValue && mm.newValue !== mm.oldValue ? setTimeout(xm, 10) : xm()
          }
          notifyListeners(mm, Hm) {
            this.localCache[mm] = Hm;
            const Um = this.listeners[mm];
            if (Um)
              for (const dm of Array.from(Um)) dm(Hm ? JSON.parse(Hm) : Hm)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((mm, Hm, Um) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: mm,
                  oldValue: Hm,
                  newValue: Um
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
          _addListener(mm, Hm) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[mm] || (this.listeners[mm] = new Set, this.localCache[mm] = this.storage.getItem(mm)), this.listeners[mm].add(Hm)
          }
          _removeListener(mm, Hm) {
            this.listeners[mm] && (this.listeners[mm].delete(Hm), 0 === this.listeners[mm].size && delete this.listeners[mm]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(mm, Hm) {
            await super._set(mm, Hm), this.localCache[mm] = JSON.stringify(Hm)
          }
          async _get(mm) {
            const Hm = await super._get(mm);
            return this.localCache[mm] = JSON.stringify(Hm), Hm
          }
          async _remove(mm) {
            await super._remove(mm), delete this.localCache[mm]
          }
        }
        pd.type = "LOCAL";
        const Md = pd;
        class Kd extends sd {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(mm, Hm) {}
          _removeListener(mm, Hm) {}
        }
        Kd.type = "SESSION";
        const Qd = Kd;
        class qd {
          constructor(mm) {
            this.eventTarget = mm, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(mm) {
            const Hm = this.receivers.find((Hm => Hm.isListeningto(mm)));
            if (Hm) return Hm;
            const Um = new qd(mm);
            return this.receivers.push(Um), Um
          }
          isListeningto(mm) {
            return this.eventTarget === mm
          }
          async handleEvent(mm) {
            const Hm = mm,
              {
                eventId: Um,
                eventType: dm,
                data: xm
              } = Hm.data,
              Am = this.handlersMap[dm];
            if (!(null === Am || void 0 === Am ? void 0 : Am.size)) return;
            Hm.ports[0].postMessage({
              status: "ack",
              eventId: Um,
              eventType: dm
            });
            const Dm = Array.from(Am).map((async mm => mm(Hm.origin, xm))),
              Bm = await
            function(mm) {
              return Promise.all(mm.map((async mm => {
                try {
                  return {
                    fulfilled: !0,
                    value: await mm
                  }
                } catch (Hm) {
                  return {
                    fulfilled: !1,
                    reason: Hm
                  }
                }
              })))
            }(Dm);
            Hm.ports[0].postMessage({
              status: "done",
              eventId: Um,
              eventType: dm,
              response: Bm
            })
          }
          _subscribe(mm, Hm) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[mm] || (this.handlersMap[mm] = new Set), this.handlersMap[mm].add(Hm)
          }
          _unsubscribe(mm, Hm) {
            this.handlersMap[mm] && Hm && this.handlersMap[mm].delete(Hm), Hm && 0 !== this.handlersMap[mm].size || delete this.handlersMap[mm], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function cd() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            Um = "";
          for (let dm = 0; dm < Hm; dm++) Um += Math.floor(10 * Math.random());
          return mm + Um
        }
        qd.receivers = [];
        class vd {
          constructor(mm) {
            this.target = mm, this.handlers = new Set
          }
          removeMessageHandler(mm) {
            mm.messageChannel && (mm.messageChannel.port1.removeEventListener("message", mm.Jb), mm.messageChannel.port1.close()), this.handlers.delete(mm)
          }
          async _send(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const dm = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!dm) throw new Error("connection_unavailable");
            let xm, Am;
            return new Promise(((Dm, Bm) => {
              const Pm = cd("", 20);
              dm.port1.start();
              const Lm = setTimeout((() => {
                Bm(new Error("unsupported_event"))
              }), Um);
              Am = {
                messageChannel: dm,
                Jb(mm) {
                  const Hm = mm;
                  if (Hm.data.eventId === Pm) switch (Hm.data.status) {
                    case "ack":
                      clearTimeout(Lm), xm = setTimeout((() => {
                        Bm(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(xm), Dm(Hm.data.response);
                      break;
                    default:
                      clearTimeout(Lm), clearTimeout(xm), Bm(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Am), dm.port1.addEventListener("message", Am.Jb), this.target.postMessage({
                eventType: mm,
                eventId: Pm,
                data: Hm
              }, [dm.port2])
            })).finally((() => {
              Am && this.removeMessageHandler(Am)
            }))
          }
        }

        function Xd() {
          return window
        }

        function td() {
          return "undefined" !== typeof Xd().WorkerGlobalScope && "function" === typeof Xd().importScripts
        }
        const jd = "firebaseLocalStorageDb",
          Zd = "firebaseLocalStorage",
          Cd = "fbase_key";
        class nd {
          constructor(mm) {
            this.request = mm
          }
          toPromise() {
            return new Promise(((mm, Hm) => {
              this.request.addEventListener("success", (() => {
                mm(this.request.result)
              })), this.request.addEventListener("error", (() => {
                Hm(this.request.error)
              }))
            }))
          }
        }

        function od(mm, Hm) {
          return mm.transaction([Zd], Hm ? "readwrite" : "readonly").objectStore(Zd)
        }

        function zd() {
          const mm = indexedDB.open(jd, 1);
          return new Promise(((Hm, Um) => {
            mm.addEventListener("error", (() => {
              Um(mm.error)
            })), mm.addEventListener("upgradeneeded", (() => {
              const Hm = mm.result;
              try {
                Hm.createObjectStore(Zd, {
                  keyPath: Cd
                })
              } catch (dm) {
                Um(dm)
              }
            })), mm.addEventListener("success", (async () => {
              const Um = mm.result;
              Um.objectStoreNames.contains(Zd) ? Hm(Um) : (Um.close(), await
                function() {
                  const mm = indexedDB.deleteDatabase(jd);
                  return new nd(mm).toPromise()
                }(), Hm(await zd()))
            }))
          }))
        }
        async function Jd(mm, Hm, Um) {
          const dm = od(mm, !0).put({
            [Cd]: Hm,
            value: Um
          });
          return new nd(dm).toPromise()
        }

        function ud(mm, Hm) {
          const Um = od(mm, !0).delete(Hm);
          return new nd(Um).toPromise()
        }
        class Td {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await zd()), this.db
          }
          async _withRetries(mm) {
            let Hm = 0;
            for (;;) try {
              const Hm = await this._openDb();
              return await mm(Hm)
            } catch (Um) {
              if (Hm++ > 3) throw Um;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return td() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = qd._getInstance(td() ? self : null), this.receiver._subscribe("keyChanged", (async (mm, Hm) => ({
              keyProcessed: (await this._poll()).includes(Hm.key)
            }))), this.receiver._subscribe("ping", (async (mm, Hm) => ["keyChanged"]))
          }
          async initializeSender() {
            var mm, Hm;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (mm) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new vd(this.activeServiceWorker);
            const Um = await this.sender._send("ping", {}, 800);
            Um && (null === (mm = Um[0]) || void 0 === mm ? void 0 : mm.fulfilled) && (null === (Hm = Um[0]) || void 0 === Hm ? void 0 : Hm.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(mm) {
            if (this.sender && this.activeServiceWorker && function() {
                var mm;
                return (null === (mm = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === mm ? void 0 : mm.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: mm
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (Hm) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const mm = await zd();
              return await Jd(mm, Nd, "1"), await ud(mm, Nd), !0
            } catch (mm) {}
            return !1
          }
          async _withPendingWrite(mm) {
            this.pendingWrites++;
            try {
              await mm()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(mm, Hm) {
            return this._withPendingWrite((async () => (await this._withRetries((Um => Jd(Um, mm, Hm))), this.localCache[mm] = Hm, this.notifyServiceWorker(mm))))
          }
          async _get(mm) {
            const Hm = await this._withRetries((Hm => async function(mm, Hm) {
              const Um = od(mm, !1).get(Hm),
                dm = await new nd(Um).toPromise();
              return void 0 === dm ? null : dm.value
            }(Hm, mm)));
            return this.localCache[mm] = Hm, Hm
          }
          async _remove(mm) {
            return this._withPendingWrite((async () => (await this._withRetries((Hm => ud(Hm, mm))), delete this.localCache[mm], this.notifyServiceWorker(mm))))
          }
          async _poll() {
            const mm = await this._withRetries((mm => {
              const Hm = od(mm, !1).getAll();
              return new nd(Hm).toPromise()
            }));
            if (!mm) return [];
            if (0 !== this.pendingWrites) return [];
            const Hm = [],
              Um = new Set;
            for (const {
                fbase_key: dm,
                value: xm
              }
              of mm) Um.add(dm), JSON.stringify(this.localCache[dm]) !== JSON.stringify(xm) && (this.notifyListeners(dm, xm), Hm.push(dm));
            for (const dm of Object.keys(this.localCache)) this.localCache[dm] && !Um.has(dm) && (this.notifyListeners(dm, null), Hm.push(dm));
            return Hm
          }
          notifyListeners(mm, Hm) {
            this.localCache[mm] = Hm;
            const Um = this.listeners[mm];
            if (Um)
              for (const dm of Array.from(Um)) dm(Hm)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(mm, Hm) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[mm] || (this.listeners[mm] = new Set, this._get(mm)), this.listeners[mm].add(Hm)
          }
          _removeListener(mm, Hm) {
            this.listeners[mm] && (this.listeners[mm].delete(Hm), 0 === this.listeners[mm].size && delete this.listeners[mm]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Td.type = "LOCAL";
        const ed = Td;
        const Sd = 1e12;
        class rd {
          constructor(mm) {
            this.auth = mm, this.counter = Sd, this._widgets = new Map
          }
          render(mm, Hm) {
            const Um = this.counter;
            return this._widgets.set(Um, new gd(mm, this.auth.name, Hm || {})), this.counter++, Um
          }
          reset(mm) {
            var Hm;
            const Um = mm || Sd;
            null === (Hm = this._widgets.get(Um)) || void 0 === Hm || Hm.delete(), this._widgets.delete(Um)
          }
          getResponse(mm) {
            var Hm;
            const Um = mm || Sd;
            return (null === (Hm = this._widgets.get(Um)) || void 0 === Hm ? void 0 : Hm.getResponse()) || ""
          }
          async execute(mm) {
            var Hm;
            const Um = mm || Sd;
            return null === (Hm = this._widgets.get(Um)) || void 0 === Hm || Hm.execute(), ""
          }
        }
        class gd {
          constructor(mm, Hm, Um) {
            this.params = Um, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const dm = "string" === typeof mm ? document.getElementById(mm) : mm;
            cm(dm, "argument-error", {
              appName: Hm
            }), this.container = dm, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(mm) {
                const Hm = [],
                  Um = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let dm = 0; dm < mm; dm++) Hm.push(Um.charAt(Math.floor(Math.random() * Um.length)));
                return Hm.join("")
              }(50);
              const {
                callback: mm,
                "expired-callback": Hm
              } = this.params;
              if (mm) try {
                mm(this.responseToken)
              } catch (Um) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, Hm) try {
                  Hm()
                } catch (Um) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const yd = XH("rcb"),
          Ed = new nm(3e4, 6e4);
        class Vd {
          constructor() {
            var mm;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (mm = Xd().grecaptcha) || void 0 === mm ? void 0 : mm.render)
          }
          load(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return cm(function(mm) {
              return mm.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(mm)
            }(Hm), mm, "argument-error"), this.shouldResolveImmediately(Hm) && QH(Xd().grecaptcha) ? Promise.resolve(Xd().grecaptcha) : new Promise(((Um, xm) => {
              const Am = Xd().setTimeout((() => {
                xm(Mm(mm, "network-request-failed"))
              }), Ed.get());
              Xd()[yd] = () => {
                Xd().clearTimeout(Am), delete Xd()[yd];
                const dm = Xd().grecaptcha;
                if (!dm || !QH(dm)) return void xm(Mm(mm, "internal-error"));
                const Dm = dm.render;
                dm.render = (mm, Hm) => {
                  const Um = Dm(mm, Hm);
                  return this.counter++, Um
                }, this.hostLanguage = Hm, Um(dm)
              };
              vH(`https://www.google.com/recaptcha/api.js??${(0,dm.gb)({onload:yd,render:"explicit",hl:Hm})}`).catch((() => {
                clearTimeout(Am), xm(Mm(mm, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(mm) {
            var Hm;
            return !!(null === (Hm = Xd().grecaptcha) || void 0 === Hm ? void 0 : Hm.render) && (mm === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Wd {
          async load(mm) {
            return new rd(mm)
          }
          clearedOneInstance() {}
        }
        const Od = "recaptcha",
          fd = {
            theme: "light",
            type: "image"
          };
        class Gd {
          constructor(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, fd),
              Um = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = Hm, this.type = Od, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = nH(Um), this.isInvisible = "invisible" === this.parameters.size, cm("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const dm = "string" === typeof mm ? document.getElementById(mm) : mm;
            cm(dm, this.auth, "argument-error"), this.container = dm, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Wd : new Vd, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const mm = await this.render(),
              Hm = this.getAssertedRecaptcha(),
              Um = Hm.getResponse(mm);
            return Um || new Promise((Um => {
              const dm = mm => {
                mm && (this.tokenChangeListeners.delete(dm), Um(mm))
              };
              this.tokenChangeListeners.add(dm), this.isInvisible && Hm.execute(mm)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (mm) {
              return Promise.reject(mm)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((mm => {
              throw this.renderPromise = null, mm
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((mm => {
              this.container.removeChild(mm)
            }))
          }
          validateStartingState() {
            cm(!this.parameters.sitekey, this.auth, "argument-error"), cm(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), cm("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(mm) {
            return Hm => {
              if (this.tokenChangeListeners.forEach((mm => mm(Hm))), "function" === typeof mm) mm(Hm);
              else if ("string" === typeof mm) {
                const Um = Xd()[mm];
                "function" === typeof Um && Um(Hm)
              }
            }
          }
          assertNotDestroyed() {
            cm(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let mm = this.container;
              if (!this.isInvisible) {
                const Hm = document.createElement("div");
                mm.appendChild(Hm), mm = Hm
              }
              this.widgetId = this.getAssertedRecaptcha().render(mm, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            cm(Zm() && !td(), this.auth, "internal-error"), await
            function() {
              let mm = null;
              return new Promise((Hm => {
                "complete" !== document.readyState ? (mm = () => Hm(), window.addEventListener("load", mm)) : Hm()
              })).catch((Hm => {
                throw mm && window.removeEventListener("load", mm), Hm
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const mm = await async function(mm) {
              return (await em(mm, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            cm(mm, this.auth, "internal-error"), this.parameters.sitekey = mm
          }
          getAssertedRecaptcha() {
            return cm(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class wd {
          constructor(mm, Hm) {
            this.verificationId = mm, this.onConfirmation = Hm
          }
          confirm(mm) {
            const Hm = wH._fromVerification(this.verificationId, mm);
            return this.onConfirmation(Hm)
          }
        }
        async function Yd(mm, Hm, Um) {
          const xm = nH(mm),
            Am = await Ux(xm, Hm, (0, dm.P)(Um));
          return new wd(Am, (mm => KU(xm, mm)))
        }
        async function mx(mm, Hm, Um) {
          const xm = (0, dm.P)(mm);
          await sU(!1, xm, "phone");
          const Am = await Ux(xm.auth, Hm, (0, dm.P)(Um));
          return new wd(Am, (mm => QU(xm, mm)))
        }
        async function Hx(mm, Hm, Um) {
          const xm = (0, dm.P)(mm),
            Am = await Ux(xm.auth, Hm, (0, dm.P)(Um));
          return new wd(Am, (mm => qU(xm, mm)))
        }
        async function Ux(mm, Hm, Um) {
          var dm;
          const xm = await Um.verify();
          try {
            let Am;
            if (cm("string" === typeof xm, mm, "argument-error"), cm(Um.type === Od, mm, "argument-error"), Am = "string" === typeof Hm ? {
                phoneNumber: Hm
              } : Hm, "session" in Am) {
              const Hm = Am.session;
              if ("phoneNumber" in Am) {
                cm("enroll" === Hm.type, mm, "internal-error");
                const Um = await
                function(mm, Hm) {
                  return em(mm, "POST", "/v2/accounts/mfaEnrollment:start", Tm(mm, Hm))
                }(mm, {
                  idToken: Hm.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Am.phoneNumber,
                    recaptchaToken: xm
                  }
                });
                return Um.phoneSessionInfo.sessionInfo
              } {
                cm("signin" === Hm.type, mm, "internal-error");
                const Um = (null === (dm = Am.multiFactorHint) || void 0 === dm ? void 0 : dm.uid) || Am.multiFactorUid;
                cm(Um, mm, "missing-multi-factor-info");
                const Dm = await
                function(mm, Hm) {
                  return em(mm, "POST", "/v2/accounts/mfaSignIn:start", Tm(mm, Hm))
                }(mm, {
                  mfaPendingCredential: Hm.credential,
                  mfaEnrollmentId: Um,
                  phoneSignInInfo: {
                    recaptchaToken: xm
                  }
                });
                return Dm.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: Hm
              } = await async function(mm, Hm) {
                return em(mm, "POST", "/v1/accounts:sendVerificationCode", Tm(mm, Hm))
              }(mm, {
                phoneNumber: Am.phoneNumber,
                recaptchaToken: xm
              });
              return Hm
            }
          } finally {
            Um._reset()
          }
        }
        async function dx(mm, Hm) {
          await NU((0, dm.P)(mm), Hm)
        }
        class xx {
          constructor(mm) {
            this.providerId = xx.PROVIDER_ID, this.auth = nH(mm)
          }
          verifyPhoneNumber(mm, Hm) {
            return Ux(this.auth, mm, (0, dm.P)(Hm))
          }
          static credential(mm, Hm) {
            return wH._fromVerification(mm, Hm)
          }
          static credentialFromResult(mm) {
            const Hm = mm;
            return xx.credentialFromTaggedObject(Hm)
          }
          static credentialFromError(mm) {
            return xx.credentialFromTaggedObject(mm.customData || {})
          }
          static credentialFromTaggedObject(mm) {
            let {
              _tokenResponse: Hm
            } = mm;
            if (!Hm) return null;
            const {
              phoneNumber: Um,
              temporaryProof: dm
            } = Hm;
            return Um && dm ? wH._fromTokenResponse(Um, dm) : null
          }
        }

        function Ax(mm, Hm) {
          return Hm ? DH(Hm) : (cm(mm._popupRedirectResolver, mm, "argument-error"), mm._popupRedirectResolver)
        }
        xx.PROVIDER_ID = "phone", xx.PHONE_SIGN_IN_METHOD = "phone";
        class Dx extends eH {
          constructor(mm) {
            super("custom", "custom"), this.params = mm
          }
          _getIdTokenResponse(mm) {
            return OH(mm, this._buildIdpRequest())
          }
          _linkToIdToken(mm, Hm) {
            return OH(mm, this._buildIdpRequest(Hm))
          }
          _getReauthenticationResolver(mm) {
            return OH(mm, this._buildIdpRequest())
          }
          _buildIdpRequest(mm) {
            const Hm = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return mm && (Hm.idToken = mm), Hm
          }
        }

        function Bx(mm) {
          return MU(mm.auth, new Dx(mm), mm.bypassAuthState)
        }

        function Px(mm) {
          const {
            auth: Hm,
            user: Um
          } = mm;
          return cm(Um, Hm, "internal-error"), pU(Um, new Dx(mm), mm.bypassAuthState)
        }
        async function Lx(mm) {
          const {
            auth: Hm,
            user: Um
          } = mm;
          return cm(Um, Hm, "internal-error"), NU(Um, new Dx(mm), mm.bypassAuthState)
        }
        class Fx {
          constructor(mm, Hm, Um, dm) {
            let xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = mm, this.resolver = Um, this.user = dm, this.bypassAuthState = xm, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Hm) ? Hm : [Hm]
          }
          execute() {
            return new Promise((async (mm, Hm) => {
              this.pendingPromise = {
                resolve: mm,
                reject: Hm
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (Um) {
                this.reject(Um)
              }
            }))
          }
          async onAuthEvent(mm) {
            const {
              urlResponse: Hm,
              sessionId: Um,
              postBody: dm,
              tenantId: xm,
              error: Am,
              type: Dm
            } = mm;
            if (Am) return void this.reject(Am);
            const Bm = {
              auth: this.auth,
              requestUri: Hm,
              sessionId: Um,
              tenantId: xm || void 0,
              postBody: dm || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Dm)(Bm))
            } catch (Pm) {
              this.reject(Pm)
            }
          }
          onError(mm) {
            this.reject(mm)
          }
          getIdpTask(mm) {
            switch (mm) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return Bx;
              case "linkViaPopup":
              case "linkViaRedirect":
                return Lx;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return Px;
              default:
                pm(this.auth, "internal-error")
            }
          }
          resolve(mm) {
            tm(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(mm), this.unregisterAndCleanUp()
          }
          reject(mm) {
            tm(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(mm), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const hx = new nm(2e3, 1e4);
        async function bx(mm, Hm, Um) {
          const dm = nH(mm);
          Qm(mm, Hm, HU);
          const xm = Ax(dm, Um);
          return new Rx(dm, "signInViaPopup", Hm, xm).executeNotNull()
        }
        async function ax(mm, Hm, Um) {
          const xm = (0, dm.P)(mm);
          Qm(xm.auth, Hm, HU);
          const Am = Ax(xm.auth, Um);
          return new Rx(xm.auth, "reauthViaPopup", Hm, Am, xm).executeNotNull()
        }
        async function kx(mm, Hm, Um) {
          const xm = (0, dm.P)(mm);
          Qm(xm.auth, Hm, HU);
          const Am = Ax(xm.auth, Um);
          return new Rx(xm.auth, "linkViaPopup", Hm, Am, xm).executeNotNull()
        }
        class Rx extends Fx {
          constructor(mm, Hm, Um, dm, xm) {
            super(mm, Hm, dm, xm), this.provider = Um, this.authWindow = null, this.pollId = null, Rx.currentPopupAction && Rx.currentPopupAction.cancel(), Rx.currentPopupAction = this
          }
          async executeNotNull() {
            const mm = await this.execute();
            return cm(mm, this.auth, "internal-error"), mm
          }
          async onExecution() {
            tm(1 === this.filter.length, "Popup operations only handle one event");
            const mm = cd();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], mm), this.authWindow.associatedEvent = mm, this.resolver._originValidation(this.auth).catch((mm => {
              this.reject(mm)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (mm => {
              mm || this.reject(Mm(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var mm;
            return (null === (mm = this.authWindow) || void 0 === mm ? void 0 : mm.associatedEvent) || null
          }
          cancel() {
            this.reject(Mm(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Rx.currentPopupAction = null
          }
          pollUserCancellation() {
            const mm = () => {
              var Hm, Um;
              (null === (Um = null === (Hm = this.authWindow) || void 0 === Hm ? void 0 : Hm.window) || void 0 === Um ? void 0 : Um.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(Mm(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(mm, hx.get())
            };
            mm()
          }
        }
        Rx.currentPopupAction = null;
        const lx = "pendingRedirect",
          Ix = new Map;
        class Nx extends Fx {
          constructor(mm, Hm) {
            super(mm, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Hm, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let mm = Ix.get(this.auth._key());
            if (!mm) {
              try {
                const Hm = await async function(mm, Hm) {
                  const Um = Kx(Hm),
                    dm = Mx(mm);
                  if (!await dm._isAvailable()) return !1;
                  const xm = "true" === await dm._get(Um);
                  return await dm._remove(Um), xm
                }(this.resolver, this.auth) ? await super.execute() : null;
                mm = () => Promise.resolve(Hm)
              } catch (Hm) {
                mm = () => Promise.reject(Hm)
              }
              Ix.set(this.auth._key(), mm)
            }
            return this.bypassAuthState || Ix.set(this.auth._key(), (() => Promise.resolve(null))), mm()
          }
          async onAuthEvent(mm) {
            if ("signInViaRedirect" === mm.type) return super.onAuthEvent(mm);
            if ("unknown" !== mm.type) {
              if (mm.eventId) {
                const Hm = await this.auth._redirectUserForId(mm.eventId);
                if (Hm) return this.user = Hm, super.onAuthEvent(mm);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function sx(mm, Hm) {
          return Mx(mm)._set(Kx(Hm), "true")
        }

        function px(mm, Hm) {
          Ix.set(mm._key(), Hm)
        }

        function Mx(mm) {
          return DH(mm._redirectPersistence)
        }

        function Kx(mm) {
          return LH(lx, mm.config.apiKey, mm.name)
        }

        function Qx(mm, Hm, Um) {
          return async function(mm, Hm, Um) {
            const dm = nH(mm);
            Qm(mm, Hm, HU), await dm._initializationPromise;
            const xm = Ax(dm, Um);
            return await sx(xm, dm), xm._openRedirect(dm, Hm, "signInViaRedirect")
          }(mm, Hm, Um)
        }

        function qx(mm, Hm, Um) {
          return async function(mm, Hm, Um) {
            const xm = (0, dm.P)(mm);
            Qm(xm.auth, Hm, HU), await xm.auth._initializationPromise;
            const Am = Ax(xm.auth, Um);
            await sx(Am, xm.auth);
            const Dm = await tx(xm);
            return Am._openRedirect(xm.auth, Hm, "reauthViaRedirect", Dm)
          }(mm, Hm, Um)
        }

        function cx(mm, Hm, Um) {
          return async function(mm, Hm, Um) {
            const xm = (0, dm.P)(mm);
            Qm(xm.auth, Hm, HU), await xm.auth._initializationPromise;
            const Am = Ax(xm.auth, Um);
            await sU(!1, xm, Hm.providerId), await sx(Am, xm.auth);
            const Dm = await tx(xm);
            return Am._openRedirect(xm.auth, Hm, "linkViaRedirect", Dm)
          }(mm, Hm, Um)
        }
        async function vx(mm, Hm) {
          return await nH(mm)._initializationPromise, Xx(mm, Hm, !1)
        }
        async function Xx(mm, Hm) {
          let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const dm = nH(mm),
            xm = Ax(dm, Hm),
            Am = new Nx(dm, xm, Um),
            Dm = await Am.execute();
          return Dm && !Um && (delete Dm.user._redirectEventId, await dm._persistUserIfCurrent(Dm.user), await dm._setRedirectUser(null, Hm)), Dm
        }
        async function tx(mm) {
          const Hm = cd(`${mm.uid}:::`);
          return mm._redirectEventId = Hm, await mm.auth._setRedirectUser(mm), await mm.auth._persistUserIfCurrent(mm), Hm
        }
        class jx {
          constructor(mm) {
            this.auth = mm, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(mm) {
            this.consumers.add(mm), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, mm) && (this.sendToConsumer(this.queuedRedirectEvent, mm), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(mm) {
            this.consumers.delete(mm)
          }
          onEvent(mm) {
            if (this.hasEventBeenHandled(mm)) return !1;
            let Hm = !1;
            return this.consumers.forEach((Um => {
              this.isEventForConsumer(mm, Um) && (Hm = !0, this.sendToConsumer(mm, Um), this.saveEventToCache(mm))
            })), this.hasHandledPotentialRedirect || ! function(mm) {
              switch (mm.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return Cx(mm);
                default:
                  return !1
              }
            }(mm) || (this.hasHandledPotentialRedirect = !0, Hm || (this.queuedRedirectEvent = mm, Hm = !0)), Hm
          }
          sendToConsumer(mm, Hm) {
            var Um;
            if (mm.error && !Cx(mm)) {
              const dm = (null === (Um = mm.error.code) || void 0 === Um ? void 0 : Um.split("auth/")[1]) || "internal-error";
              Hm.onError(Mm(this.auth, dm))
            } else Hm.onAuthEvent(mm)
          }
          isEventForConsumer(mm, Hm) {
            const Um = null === Hm.eventId || !!mm.eventId && mm.eventId === Hm.eventId;
            return Hm.filter.includes(mm.type) && Um
          }
          hasEventBeenHandled(mm) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Zx(mm))
          }
          saveEventToCache(mm) {
            this.cachedEventUids.add(Zx(mm)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Zx(mm) {
          return [mm.type, mm.eventId, mm.sessionId, mm.tenantId].filter((mm => mm)).join("-")
        }

        function Cx(mm) {
          let {
            type: Hm,
            error: Um
          } = mm;
          return "unknown" === Hm && "auth/no-auth-event" === (null === Um || void 0 === Um ? void 0 : Um.code)
        }
        const nx = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          ox = /^https?/;
        async function zx(mm) {
          if (mm.config.emulator) return;
          const {
            authorizedDomains: Hm
          } = await async function(mm) {
            return em(mm, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(mm);
          for (const dm of Hm) try {
            if (Jx(dm)) return
          } catch (Um) {}
          pm(mm, "unauthorized-domain")
        }

        function Jx(mm) {
          const Hm = jm(),
            {
              protocol: Um,
              hostname: dm
            } = new URL(Hm);
          if (mm.startsWith("chrome-extension://")) {
            const xm = new URL(mm);
            return "" === xm.hostname && "" === dm ? "chrome-extension:" === Um && mm.replace("chrome-extension://", "") === Hm.replace("chrome-extension://", "") : "chrome-extension:" === Um && xm.hostname === dm
          }
          if (!ox.test(Um)) return !1;
          if (nx.test(mm)) return dm === mm;
          const xm = mm.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + xm + "|" + xm + ")$", "i").test(dm)
        }
        const ux = new nm(3e4, 6e4);

        function Tx() {
          const mm = Xd().___jsl;
          if (null === mm || void 0 === mm ? void 0 : mm.H)
            for (const Hm of Object.keys(mm.H))
              if (mm.H[Hm].r = mm.H[Hm].r || [], mm.H[Hm].L = mm.H[Hm].L || [], mm.H[Hm].r = [...mm.H[Hm].L], mm.CP)
                for (let Um = 0; Um < mm.CP.length; Um++) mm.CP[Um] = null
        }
        let ex = null;

        function Sx(mm) {
          return ex = ex || function(mm) {
            return new Promise(((Hm, Um) => {
              var dm, xm, Am;

              function Dm() {
                Tx(), gapi.load("gapi.iframes", {
                  callback: () => {
                    Hm(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Tx(), Um(Mm(mm, "network-request-failed"))
                  },
                  timeout: ux.get()
                })
              }
              if (null === (xm = null === (dm = Xd().gapi) || void 0 === dm ? void 0 : dm.iframes) || void 0 === xm ? void 0 : xm.Iframe) Hm(gapi.iframes.getContext());
              else {
                if (!(null === (Am = Xd().gapi) || void 0 === Am ? void 0 : Am.load)) {
                  const Hm = XH("iframefcb");
                  return Xd()[Hm] = () => {
                    gapi.load ? Dm() : Um(Mm(mm, "network-request-failed"))
                  }, vH(`https://apis.google.com/js/api.js?onload=${Hm}`).catch((mm => Um(mm)))
                }
                Dm()
              }
            })).catch((mm => {
              throw ex = null, mm
            }))
          }(mm), ex
        }
        const rx = new nm(5e3, 15e3),
          gx = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          yx = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Ex(mm) {
          const Hm = mm.config;
          cm(Hm.authDomain, mm, "auth-domain-config-required");
          const Um = Hm.emulator ? om(Hm, "emulator/auth/iframe") : `https://${mm.config.authDomain}/__/auth/iframe`,
            Am = {
              apiKey: Hm.apiKey,
              appName: mm.name,
              v: xm.e
            },
            Dm = yx.get(mm.config.apiHost);
          Dm && (Am.eid = Dm);
          const Bm = mm._getFrameworks();
          return Bm.length && (Am.fw = Bm.join(",")), `${Um}?${(0,dm.gb)(Am).slice(1)}`
        }
        const Vx = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Wx {
          constructor(mm) {
            this.window = mm, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (mm) {}
          }
        }

        function Ox(mm, Hm, Um) {
          let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Dm = Math.max((window.screen.availHeight - Am) / 2, 0).toString(),
            Bm = Math.max((window.screen.availWidth - xm) / 2, 0).toString();
          let Pm = "";
          const Lm = Object.assign(Object.assign({}, Vx), {
              width: xm.toString(),
              height: Am.toString(),
              top: Dm,
              left: Bm
            }),
            Fm = (0, dm.Q)().toLowerCase();
          Um && (Pm = kH(Fm) ? "_blank" : Um), bH(Fm) && (Hm = Hm || "http://localhost", Lm.scrollbars = "yes");
          const hm = Object.entries(Lm).reduce(((mm, Hm) => {
            let [Um, dm] = Hm;
            return `${mm}${Um}=${dm},`
          }), "");
          if (function() {
              var mm;
              return sH(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dm.Q)()) && !!(null === (mm = window.navigator) || void 0 === mm ? void 0 : mm.standalone)
            }(Fm) && "_self" !== Pm) return function(mm, Hm) {
            const Um = document.createElement("a");
            Um.href = mm, Um.target = Hm;
            const dm = document.createEvent("MouseEvent");
            dm.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), Um.dispatchEvent(dm)
          }(Hm || "", Pm), new Wx(null);
          const bm = window.open(Hm || "", Pm, hm);
          cm(bm, mm, "popup-blocked");
          try {
            bm.focus()
          } catch (am) {}
          return new Wx(bm)
        }
        const fx = "__/auth/handler",
          Gx = "emulator/auth/handler",
          wx = encodeURIComponent("fac");
        async function Yx(mm, Hm, Um, Am, Dm, Bm) {
            cm(mm.config.authDomain, mm, "auth-domain-config-required"), cm(mm.config.apiKey, mm, "invalid-api-key");
            const Pm = {
              apiKey: mm.config.apiKey,
              appName: mm.name,
              authType: Um,
              redirectUrl: Am,
              v: xm.e,
              eventId: Dm
            };
            if (Hm instanceof HU) {
              Hm.setDefaultLanguage(mm.languageCode), Pm.providerId = Hm.providerId || "", (0, dm.V)(Hm.getCustomParameters()) || (Pm.customParameters = JSON.stringify(Hm.getCustomParameters()));
              for (const [mm, Hm] of Object.entries(Bm || {})) Pm[mm] = Hm
            }
            if (Hm instanceof UU) {
              const mm = Hm.getScopes().filter((mm => "" !== mm));
              mm.length > 0 && (Pm.scopes = mm.join(","))
            }
            mm.tenantId && (Pm.tid = mm.tenantId);
            const Lm = Pm;
            for (const dm of Object.keys(Lm)) void 0 === Lm[dm] && delete Lm[dm];
            const Fm = await mm._getAppCheckToken(),
              hm = Fm ? `#${wx}=${encodeURIComponent(Fm)}` : "";
            return `${function(mm){let{config:Hm}=mm;if(!Hm.emulator)return`
            https: //${Hm.authDomain}/${fx}`;return om(Hm,Gx)}(mm)}?${(0,dm.gb)(Lm).slice(1)}${hm}`}const ix="webStorageSupport";const mA=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Qd,this._completeRedirectFn=Xx,this._overrideRedirectResult=px}async _openPopup(mm,Hm,Um,dm){var xm;tm(null===(xm=this.eventManagers[mm._key()])||void 0===xm?void 0:xm.manager,"_initialize() not called before _openPopup()");return Ox(mm,await Yx(mm,Hm,Um,jm(),dm),cd())}async _openRedirect(mm,Hm,Um,dm){await this._originValidation(mm);return function(mm){Xd().location.href=mm}(await Yx(mm,Hm,Um,jm(),dm)),new Promise((()=>{}))}_initialize(mm){const Hm=mm._key();if(this.eventManagers[Hm]){const{manager:mm,promise:Um}=this.eventManagers[Hm];return mm?Promise.resolve(mm):(tm(Um,"If manager is not set, promise should be"),Um)}const Um=this.initAndGetManager(mm);return this.eventManagers[Hm]={promise:Um},Um.catch((()=>{delete this.eventManagers[Hm]})),Um}async initAndGetManager(mm){const Hm=await async function(mm){const Hm=await Sx(mm),Um=Xd().gapi;return cm(Um,mm,"internal-error"),Hm.open({where:document.body,url:Ex(mm),messageHandlersFilter:Um.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:gx,dontclear:!0},(Hm=>new Promise((async(Um,dm)=>{await Hm.restyle({setHideOnLeave:!1});const xm=Mm(mm,"network-request-failed"),Am=Xd().setTimeout((()=>{dm(xm)}),rx.get());function Dm(){Xd().clearTimeout(Am),Um(Hm)}Hm.ping(Dm).then(Dm,(()=>{dm(xm)}))}))))}(mm),Um=new jx(mm);return Hm.register("authEvent",(Hm=>{cm(null===Hm||void 0===Hm?void 0:Hm.authEvent,mm,"invalid-auth-event");return{status:Um.onEvent(Hm.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[mm._key()]={manager:Um},this.iframes[mm._key()]=Hm,Um}_isIframeWebStorageSupported(mm,Hm){this.iframes[mm._key()].send(ix,{type:ix},(Um=>{var dm;const xm=null===(dm=null===Um||void 0===Um?void 0:Um[0])||void 0===dm?void 0:dm[ix];void 0!==xm&&Hm(!!xm),pm(mm,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(mm){const Hm=mm._key();return this.originValidationPromises[Hm]||(this.originValidationPromises[Hm]=zx(mm)),this.originValidationPromises[Hm]}get _shouldInitProactively(){return pH()||aH()||sH()}};class HA{constructor(mm){this.factorId=mm}_process(mm,Hm,Um){switch(Hm.type){case"enroll":return this._finalizeEnroll(mm,Hm.credential,Um);case"signin":return this._finalizeSignIn(mm,Hm.credential);default:return Xm("unexpected MultiFactorSessionType")}}}class UA extends HA{constructor(mm){super("phone"),this.credential=mm}static _fromCredential(mm){return new UA(mm)}_finalizeEnroll(mm,Hm,Um){return function(mm,Hm){return em(mm,"POST","/v2/accounts/mfaEnrollment:finalize",Tm(mm,Hm))}(mm,{idToken:Hm,displayName:Um,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(mm,Hm){return function(mm,Hm){return em(mm,"POST","/v2/accounts/mfaSignIn:finalize",Tm(mm,Hm))}(mm,{mfaPendingCredential:Hm,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class dA{constructor(){}static assertion(mm){return UA._fromCredential(mm)}}dA.FACTOR_ID="phone";class xA{static assertionForEnrollment(mm,Hm){return AA._fromSecret(mm,Hm)}static assertionForSignIn(mm,Hm){return AA._fromEnrollmentId(mm,Hm)}static async generateSecret(mm){const Hm=mm;cm("undefined"!==typeof Hm.auth,"internal-error");const Um=await(dm=Hm.auth,xm={idToken:Hm.credential,totpEnrollmentInfo:{}},em(dm,"POST","/v2/accounts/mfaEnrollment:start",Tm(dm,xm)));var dm,xm;return DA._fromStartTotpMfaEnrollmentResponse(Um,Hm.auth)}}xA.FACTOR_ID="totp";class AA extends HA{constructor(mm,Hm,Um){super("totp"),this.otp=mm,this.enrollmentId=Hm,this.secret=Um}static _fromSecret(mm,Hm){return new AA(Hm,void 0,mm)}static _fromEnrollmentId(mm,Hm){return new AA(Hm,mm)}async _finalizeEnroll(mm,Hm,Um){return cm("undefined"!==typeof this.secret,mm,"argument-error"),function(mm,Hm){return em(mm,"POST","/v2/accounts/mfaEnrollment:finalize",Tm(mm,Hm))}(mm,{idToken:Hm,displayName:Um,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(mm,Hm){cm(void 0!==this.enrollmentId&&void 0!==this.otp,mm,"argument-error");const Um={verificationCode:this.otp};return function(mm,Hm){return em(mm,"POST","/v2/accounts/mfaSignIn:finalize",Tm(mm,Hm))}(mm,{mfaPendingCredential:Hm,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:Um})}}class DA{constructor(mm,Hm,Um,dm,xm,Am,Dm){this.sessionInfo=Am,this.auth=Dm,this.secretKey=mm,this.hashingAlgorithm=Hm,this.codeLength=Um,this.codeIntervalSeconds=dm,this.enrollmentCompletionDeadline=xm}static _fromStartTotpMfaEnrollmentResponse(mm,Hm){return new DA(mm.totpSessionInfo.sharedSecretKey,mm.totpSessionInfo.hashingAlgorithm,mm.totpSessionInfo.verificationCodeLength,mm.totpSessionInfo.periodSec,new Date(mm.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),mm.totpSessionInfo.sessionInfo,Hm)}_makeTotpVerificationInfo(mm){return{sessionInfo:this.sessionInfo,verificationCode:mm}}generateQrCodeUrl(mm,Hm){var Um;let dm=!1;return(BA(mm)||BA(Hm))&&(dm=!0),dm&&(BA(mm)&&(mm=(null===(Um=this.auth.currentUser)||void 0===Um?void 0:Um.email)||"unknownuser"),BA(Hm)&&(Hm=this.auth.name)),`otpauth://totp/${Hm}:${mm}?secret=${this.secretKey}&issuer=${Hm}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function BA(mm){return"undefined"===typeof mm||0===(null===mm||void 0===mm?void 0:mm.length)}var PA="@firebase/auth",LA="0.23.2";class FA{constructor(mm){this.auth=mm,this.internalListeners=new Map}getUid(){var mm;return this.assertAuthConfigured(),(null===(mm=this.auth.currentUser)||void 0===mm?void 0:mm.uid)||null}async getToken(mm){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(mm)}}addAuthTokenListener(mm){if(this.assertAuthConfigured(),this.internalListeners.has(mm))return;const Hm=this.auth.onIdTokenChanged((Hm=>{mm((null===Hm||void 0===Hm?void 0:Hm.stsTokenManager.accessToken)||null)}));this.internalListeners.set(mm,Hm),this.updateProactiveRefresh()}removeAuthTokenListener(mm){this.assertAuthConfigured();const Hm=this.internalListeners.get(mm);Hm&&(this.internalListeners.delete(mm),Hm(),this.updateProactiveRefresh())}assertAuthConfigured(){cm(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const hA=(0,dm.M)("authIdTokenMaxAge")||300;let bA=null;const aA=mm=>async Hm=>{const Um=Hm&&await Hm.getIdTokenResult(),dm=Um&&((new Date).getTime()-Date.parse(Um.issuedAtTime))/1e3;if(dm&&dm>hA)return;const xm=null===Um||void 0===Um?void 0:Um.token;bA!==xm&&(bA=xm,await fetch(mm,{method:xm?"POST":"DELETE",headers:xm?{Authorization:`Bearer ${xm}`}:{}}))};function kA(){let mm=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,xm.G)();const Hm=(0,xm.u)(mm,"auth");if(Hm.isInitialized())return Hm.getImmediate();const Um=zH(mm,{popupRedirectResolver:mA,persistence:[ed,Md,Qd]}),Am=(0,dm.M)("authTokenSyncURL");if(Am){const mm=aA(Am);Ad(Um,mm,(()=>mm(Um.currentUser))),xd(Um,(Hm=>mm(Hm)))}const Dm=(0,dm.K)("auth");return Dm&&JH(Um,`http://${Dm}`),Um}var RA;RA="Browser",(0,xm.v)(new Bm.g("auth",((mm,Hm)=>{let{options:Um}=Hm;const dm=mm.getProvider("app").getImmediate(),xm=mm.getProvider("heartbeat"),Am=mm.getProvider("app-check-internal"),{apiKey:Dm,authDomain:Bm}=dm.options;cm(Dm&&!Dm.includes(":"),"invalid-api-key",{appName:dm.name});const Pm={apiKey:Dm,authDomain:Bm,clientPlatform:RA,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:MH(RA)},Lm=new CH(dm,xm,Am,Pm);return function(mm,Hm){const Um=(null===Hm||void 0===Hm?void 0:Hm.persistence)||[],dm=(Array.isArray(Um)?Um:[Um]).map(DH);(null===Hm||void 0===Hm?void 0:Hm.errorMap)&&mm._updateErrorMap(Hm.errorMap),mm._initializeWithPersistence(dm,null===Hm||void 0===Hm?void 0:Hm.popupRedirectResolver)}(Lm,Um),Lm}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((mm,Hm,Um)=>{mm.getProvider("auth-internal").initialize()}))),(0,xm.v)(new Bm.g("auth-internal",(mm=>(mm=>new FA(mm))(nH(mm.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,xm.N)(PA,LA,function(mm){switch(mm){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(RA)),(0,xm.N)(PA,LA,"esm2017")}};Object.freeze(modules);for(const mm in modules)Object.freeze(modules[mm]);