/*! For license information please see txy4so.341.d77fd562.chunk.js.LICENSE.txt */
export const id = 341;
export const ids = [341];
export const modules = {
    44030: (FF, LF, yF) => {
        yF.r(LF), yF.d(LF, {
          ActionCodeOperation: () => AF,
          ActionCodeURL: () => TL,
          AuthCredential: () => mL,
          AuthErrorCodes: () => bF,
          EmailAuthCredential: () => lL,
          EmailAuthProvider: () => dL,
          FacebookAuthProvider: () => Ey,
          FactorId: () => uF,
          GithubAuthProvider: () => Uy,
          GoogleAuthProvider: () => Vy,
          OAuthCredential: () => jL,
          OAuthProvider: () => yy,
          OperationType: () => rF,
          PhoneAuthCredential: () => xL,
          PhoneAuthProvider: () => LV,
          PhoneMultiFactorGenerator: () => FU,
          ProviderId: () => HF,
          RecaptchaVerifier: () => jE,
          SAMLAuthProvider: () => py,
          SignInMethod: () => NF,
          TotpMultiFactorGenerator: () => LU,
          TotpSecret: () => EU,
          TwitterAuthProvider: () => uy,
          applyActionCode: () => ny,
          beforeAuthStateChanged: () => VE,
          browserLocalPersistence: () => QE,
          browserPopupRedirectResolver: () => TV,
          browserSessionPersistence: () => wE,
          checkActionCode: () => Iy,
          confirmPasswordReset: () => Py,
          connectAuthEmulator: () => WL,
          createUserWithEmailAndPassword: () => Wy,
          debugErrorMap: () => JF,
          deleteUser: () => HE,
          fetchSignInMethodsForEmail: () => zy,
          getAdditionalUserInfo: () => FE,
          getAuth: () => rU,
          getIdToken: () => lF,
          getIdTokenResult: () => OF,
          getMultiFactorResolver: () => AE,
          getRedirectResult: () => RV,
          inMemoryPersistence: () => pL,
          indexedDBLocalPersistence: () => cE,
          initializeAuth: () => DL,
          initializeRecaptchaConfig: () => yE,
          isSignInWithEmailLink: () => my,
          linkWithCredential: () => ay,
          linkWithPhoneNumber: () => TE,
          linkWithPopup: () => rV,
          linkWithRedirect: () => aV,
          multiFactor: () => GE,
          onAuthStateChanged: () => UE,
          onIdTokenChanged: () => EE,
          parseActionCodeURL: () => iL,
          prodErrorMap: () => GF,
          reauthenticateWithCredential: () => Ry,
          reauthenticateWithPhoneNumber: () => iE,
          reauthenticateWithPopup: () => NV,
          reauthenticateWithRedirect: () => wV,
          reload: () => FL,
          sendEmailVerification: () => By,
          sendPasswordResetEmail: () => ky,
          sendSignInLinkToEmail: () => cy,
          setPersistence: () => LE,
          signInAnonymously: () => Ay,
          signInWithCredential: () => wy,
          signInWithCustomToken: () => qy,
          signInWithEmailAndPassword: () => Ky,
          signInWithEmailLink: () => hy,
          signInWithPhoneNumber: () => xE,
          signInWithPopup: () => HV,
          signInWithRedirect: () => MV,
          signOut: () => uE,
          unlink: () => ey,
          updateCurrentUser: () => pE,
          updateEmail: () => Sy,
          updatePassword: () => ly,
          updatePhoneNumber: () => FV,
          updateProfile: () => sy,
          useDeviceLanguage: () => ZE,
          verifyBeforeUpdateEmail: () => oy,
          verifyPasswordResetCode: () => Dy
        });
        var EF = yF(44017),
          VF = yF(44005);

        function UF(FF, LF) {
          var yF = {};
          for (var EF in FF) Object.prototype.hasOwnProperty.call(FF, EF) && LF.indexOf(EF) < 0 && (yF[EF] = FF[EF]);
          if (null != FF && "function" === typeof Object.getOwnPropertySymbols) {
            var VF = 0;
            for (EF = Object.getOwnPropertySymbols(FF); VF < EF.length; VF++) LF.indexOf(EF[VF]) < 0 && Object.prototype.propertyIsEnumerable.call(FF, EF[VF]) && (yF[EF[VF]] = FF[EF[VF]])
          }
          return yF
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var ZF = yF(44022),
          pF = yF(44008);
        const uF = {
            PHONE: "phone",
            TOTP: "totp"
          },
          HF = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          NF = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          rF = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          AF = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function CF() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const JF = function() {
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
          GF = CF,
          eF = new EF.g("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          bF = {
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
          vF = new ZF.h("@firebase/auth");

        function QF(FF) {
          if (vF.logLevel <= ZF.d.ERROR) {
            for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
            vF.error(`Auth (${VF.h}): ${FF}`, ...yF)
          }
        }

        function MF(FF) {
          for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
          throw qF(FF, ...yF)
        }

        function wF(FF) {
          for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
          return qF(FF, ...yF)
        }

        function aF(FF, LF, yF) {
          const VF = Object.assign(Object.assign({}, GF()), {
            [LF]: yF
          });
          return new EF.g("auth", "Firebase", VF).create(LF, {
            appName: FF.name
          })
        }

        function RF(FF, LF, yF) {
          if (!(LF instanceof yF)) throw yF.name !== LF.constructor.name && MF(FF, "argument-error"), aF(FF, "argument-error", `Type of ${LF.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function qF(FF) {
          for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
          if ("string" !== typeof FF) {
            const LF = yF[0],
              EF = [...yF.slice(1)];
            return EF[0] && (EF[0].appName = FF.name), FF._errorFactory.create(LF, ...EF)
          }
          return eF.create(FF, ...yF)
        }

        function gF(FF, LF) {
          if (!FF) {
            for (var yF = arguments.length, EF = new Array(yF > 2 ? yF - 2 : 0), VF = 2; VF < yF; VF++) EF[VF - 2] = arguments[VF];
            throw qF(LF, ...EF)
          }
        }

        function fF(FF) {
          const LF = "INTERNAL ASSERTION FAILED: " + FF;
          throw QF(LF), new Error(LF)
        }

        function tF(FF, LF) {
          FF || fF(LF)
        }

        function XF() {
          var FF;
          return "undefined" !== typeof self && (null === (FF = self.location) || void 0 === FF ? void 0 : FF.href) || ""
        }

        function kF() {
          return "http:" === PF() || "https:" === PF()
        }

        function PF() {
          var FF;
          return "undefined" !== typeof self && (null === (FF = self.location) || void 0 === FF ? void 0 : FF.protocol) || null
        }
        class nF {
          constructor(FF, LF) {
            this.shortDelay = FF, this.longDelay = LF, tF(LF > FF, "Short delay should be less than long delay!"), this.isMobile = (0, EF.db)() || (0, EF.hb)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (kF() || (0, EF.S)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function IF(FF, LF) {
          tF(FF.emulator, "Emulator should always be set here");
          const {
            url: yF
          } = FF.emulator;
          return LF ? `${yF}${LF.startsWith("/")?LF.slice(1):LF}` : yF
        }
        class DF {
          static initialize(FF, LF, yF) {
            this.fetchImpl = FF, LF && (this.headersImpl = LF), yF && (this.responseImpl = yF)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void fF("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void fF("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void fF("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const WF = {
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
          KF = new nF(3e4, 6e4);

        function cF(FF, LF) {
          return FF.tenantId && !LF.tenantId ? Object.assign(Object.assign({}, LF), {
            tenantId: FF.tenantId
          }) : LF
        }
        async function mF(FF, LF, yF, VF) {
          return hF(FF, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let UF = {},
              ZF = {};
            VF && ("GET" === LF ? ZF = VF : UF = {
              body: JSON.stringify(VF)
            });
            const pF = (0, EF.ob)(Object.assign({
                key: FF.config.apiKey
              }, ZF)).slice(1),
              uF = await FF._getAdditionalHeaders();
            return uF["Content-Type"] = "application/json", FF.languageCode && (uF["X-Firebase-Locale"] = FF.languageCode), DF.fetch()(BF(FF, FF.config.apiHost, yF, pF), Object.assign({
              method: LF,
              headers: uF,
              referrerPolicy: "no-referrer"
            }, UF))
          }))
        }
        async function hF(FF, LF, yF) {
          FF._canInitEmulator = !1;
          const VF = Object.assign(Object.assign({}, WF), LF);
          try {
            const LF = new oF(FF),
              EF = await Promise.race([yF(), LF.promise]);
            LF.clearNetworkTimeout();
            const UF = await EF.json();
            if ("needConfirmation" in UF) throw sF(FF, "account-exists-with-different-credential", UF);
            if (EF.ok && !("errorMessage" in UF)) return UF;
            {
              const LF = EF.ok ? UF.errorMessage : UF.error.message,
                [yF, ZF] = LF.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === yF) throw sF(FF, "credential-already-in-use", UF);
              if ("EMAIL_EXISTS" === yF) throw sF(FF, "email-already-in-use", UF);
              if ("USER_DISABLED" === yF) throw sF(FF, "user-disabled", UF);
              const pF = VF[yF] || yF.toLowerCase().replace(/[_\s]+/g, "-");
              if (ZF) throw aF(FF, pF, ZF);
              MF(FF, pF)
            }
          } catch (UF) {
            if (UF instanceof EF.h) throw UF;
            MF(FF, "network-request-failed", {
              message: String(UF)
            })
          }
        }
        async function zF(FF, LF, yF, EF) {
          let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const UF = await mF(FF, LF, yF, EF, VF);
          return "mfaPendingCredential" in UF && MF(FF, "multi-factor-auth-required", {
            _serverResponse: UF
          }), UF
        }

        function BF(FF, LF, yF, EF) {
          const VF = `${LF}${yF}?${EF}`;
          return FF.config.emulator ? IF(FF.config, VF) : `${FF.config.apiScheme}://${VF}`
        }
        class oF {
          constructor(FF) {
            this.auth = FF, this.timer = null, this.promise = new Promise(((FF, LF) => {
              this.timer = setTimeout((() => LF(wF(this.auth, "network-request-failed"))), KF.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function sF(FF, LF, yF) {
          const EF = {
            appName: FF.name
          };
          yF.email && (EF.email = yF.email), yF.phoneNumber && (EF.phoneNumber = yF.phoneNumber);
          const VF = wF(FF, LF, EF);
          return VF.customData._tokenResponse = yF, VF
        }

        function SF(FF) {
          if (FF) try {
            const LF = new Date(Number(FF));
            if (!isNaN(LF.getTime())) return LF.toUTCString()
          } catch (LF) {}
        }

        function lF(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, EF.L)(FF).getIdToken(LF)
        }
        async function OF(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const yF = (0, EF.L)(FF),
            VF = await yF.getIdToken(LF),
            UF = YF(VF);
          gF(UF && UF.exp && UF.auth_time && UF.iat, yF.auth, "internal-error");
          const ZF = "object" === typeof UF.firebase ? UF.firebase : void 0,
            pF = null === ZF || void 0 === ZF ? void 0 : ZF.sign_in_provider;
          return {
            claims: UF,
            token: VF,
            authTime: SF(jF(UF.auth_time)),
            issuedAtTime: SF(jF(UF.iat)),
            expirationTime: SF(jF(UF.exp)),
            signInProvider: pF || null,
            signInSecondFactor: (null === ZF || void 0 === ZF ? void 0 : ZF.sign_in_second_factor) || null
          }
        }

        function jF(FF) {
          return 1e3 * Number(FF)
        }

        function YF(FF) {
          const [LF, yF, VF] = FF.split(".");
          if (void 0 === LF || void 0 === yF || void 0 === VF) return QF("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const FF = (0, EF.k)(yF);
            return FF ? JSON.parse(FF) : (QF("Failed to decode base64 JWT payload"), null)
          } catch (UF) {
            return QF("Caught error parsing JWT payload as JSON", null === UF || void 0 === UF ? void 0 : UF.toString()), null
          }
        }
        async function xF(FF, LF) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return LF;
          try {
            return await LF
          } catch (yF) {
            throw yF instanceof EF.h && function(FF) {
              let {
                code: LF
              } = FF;
              return "auth/user-disabled" === LF || "auth/user-token-expired" === LF
            }(yF) && FF.auth.currentUser === FF && await FF.auth.signOut(), yF
          }
        }
        class TF {
          constructor(FF) {
            this.user = FF, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(FF) {
            var LF;
            if (FF) {
              const FF = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), FF
            } {
              this.errorBackoff = 3e4;
              const FF = (null !== (LF = this.user.stsTokenManager.expirationTime) && void 0 !== LF ? LF : 0) - Date.now() - 3e5;
              return Math.max(0, FF)
            }
          }
          schedule() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const LF = this.getInterval(FF);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), LF)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (FF) {
              return void("auth/network-request-failed" === (null === FF || void 0 === FF ? void 0 : FF.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class iF {
          constructor(FF, LF) {
            this.createdAt = FF, this.lastLoginAt = LF, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = SF(this.lastLoginAt), this.creationTime = SF(this.createdAt)
          }
          _copy(FF) {
            this.createdAt = FF.createdAt, this.lastLoginAt = FF.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function dF(FF) {
          var LF;
          const yF = FF.auth,
            EF = await FF.getIdToken(),
            VF = await xF(FF, async function(FF, LF) {
              return mF(FF, "POST", "/v1/accounts:lookup", LF)
            }(yF, {
              idToken: EF
            }));
          gF(null === VF || void 0 === VF ? void 0 : VF.users.length, yF, "internal-error");
          const ZF = VF.users[0];
          FF._notifyReloadListener(ZF);
          const pF = (null === (LF = ZF.providerUserInfo) || void 0 === LF ? void 0 : LF.length) ? ZF.providerUserInfo.map((FF => {
            var {
              providerId: LF
            } = FF, yF = UF(FF, ["providerId"]);
            return {
              providerId: LF,
              uid: yF.rawId || "",
              displayName: yF.displayName || null,
              email: yF.email || null,
              phoneNumber: yF.phoneNumber || null,
              photoURL: yF.photoUrl || null
            }
          })) : [];
          const uF = (HF = FF.providerData, NF = pF, [...HF.filter((FF => !NF.some((LF => LF.providerId === FF.providerId)))), ...NF]);
          var HF, NF;
          const rF = FF.isAnonymous,
            AF = !(FF.email && ZF.passwordHash) && !(null === uF || void 0 === uF ? void 0 : uF.length),
            CF = !!rF && AF,
            JF = {
              uid: ZF.localId,
              displayName: ZF.displayName || null,
              photoURL: ZF.photoUrl || null,
              email: ZF.email || null,
              emailVerified: ZF.emailVerified || !1,
              phoneNumber: ZF.phoneNumber || null,
              tenantId: ZF.tenantId || null,
              providerData: uF,
              metadata: new iF(ZF.createdAt, ZF.lastLoginAt),
              isAnonymous: CF
            };
          Object.assign(FF, JF)
        }
        async function FL(FF) {
          const LF = (0, EF.L)(FF);
          await dF(LF), await LF.auth._persistUserIfCurrent(LF), LF.auth._notifyListenersIfCurrent(LF)
        }
        class LL {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(FF) {
            gF(FF.idToken, "internal-error"), gF("undefined" !== typeof FF.idToken, "internal-error"), gF("undefined" !== typeof FF.refreshToken, "internal-error");
            const LF = "expiresIn" in FF && "undefined" !== typeof FF.expiresIn ? Number(FF.expiresIn) : function(FF) {
              const LF = YF(FF);
              return gF(LF, "internal-error"), gF("undefined" !== typeof LF.exp, "internal-error"), gF("undefined" !== typeof LF.iat, "internal-error"), Number(LF.exp) - Number(LF.iat)
            }(FF.idToken);
            this.updateTokensAndExpiration(FF.idToken, FF.refreshToken, LF)
          }
          async getToken(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return gF(!this.accessToken || this.refreshToken, FF, "user-token-expired"), LF || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(FF, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(FF, LF) {
            const {
              accessToken: yF,
              refreshToken: VF,
              expiresIn: UF
            } = await async function(FF, LF) {
              const yF = await hF(FF, {}, (async () => {
                const yF = (0, EF.ob)({
                    grant_type: "refresh_token",
                    refresh_token: LF
                  }).slice(1),
                  {
                    tokenApiHost: VF,
                    apiKey: UF
                  } = FF.config,
                  ZF = BF(FF, VF, "/v1/token", `key=${UF}`),
                  pF = await FF._getAdditionalHeaders();
                return pF["Content-Type"] = "application/x-www-form-urlencoded", DF.fetch()(ZF, {
                  method: "POST",
                  headers: pF,
                  body: yF
                })
              }));
              return {
                accessToken: yF.access_token,
                expiresIn: yF.expires_in,
                refreshToken: yF.refresh_token
              }
            }(FF, LF);
            this.updateTokensAndExpiration(yF, VF, Number(UF))
          }
          updateTokensAndExpiration(FF, LF, yF) {
            this.refreshToken = LF || null, this.accessToken = FF || null, this.expirationTime = Date.now() + 1e3 * yF
          }
          static fromJSON(FF, LF) {
            const {
              refreshToken: yF,
              accessToken: EF,
              expirationTime: VF
            } = LF, UF = new LL;
            return yF && (gF("string" === typeof yF, "internal-error", {
              appName: FF
            }), UF.refreshToken = yF), EF && (gF("string" === typeof EF, "internal-error", {
              appName: FF
            }), UF.accessToken = EF), VF && (gF("number" === typeof VF, "internal-error", {
              appName: FF
            }), UF.expirationTime = VF), UF
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(FF) {
            this.accessToken = FF.accessToken, this.refreshToken = FF.refreshToken, this.expirationTime = FF.expirationTime
          }
          _clone() {
            return Object.assign(new LL, this.toJSON())
          }
          _performRefresh() {
            return fF("not implemented")
          }
        }

        function yL(FF, LF) {
          gF("string" === typeof FF || "undefined" === typeof FF, "internal-error", {
            appName: LF
          })
        }
        class EL {
          constructor(FF) {
            var {
              uid: LF,
              auth: yF,
              stsTokenManager: EF
            } = FF, VF = UF(FF, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new TF(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = LF, this.auth = yF, this.stsTokenManager = EF, this.accessToken = EF.accessToken, this.displayName = VF.displayName || null, this.email = VF.email || null, this.emailVerified = VF.emailVerified || !1, this.phoneNumber = VF.phoneNumber || null, this.photoURL = VF.photoURL || null, this.isAnonymous = VF.isAnonymous || !1, this.tenantId = VF.tenantId || null, this.providerData = VF.providerData ? [...VF.providerData] : [], this.metadata = new iF(VF.createdAt || void 0, VF.lastLoginAt || void 0)
          }
          async getIdToken(FF) {
            const LF = await xF(this, this.stsTokenManager.getToken(this.auth, FF));
            return gF(LF, this.auth, "internal-error"), this.accessToken !== LF && (this.accessToken = LF, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), LF
          }
          getIdTokenResult(FF) {
            return OF(this, FF)
          }
          reload() {
            return FL(this)
          }
          _assign(FF) {
            this !== FF && (gF(this.uid === FF.uid, this.auth, "internal-error"), this.displayName = FF.displayName, this.photoURL = FF.photoURL, this.email = FF.email, this.emailVerified = FF.emailVerified, this.phoneNumber = FF.phoneNumber, this.isAnonymous = FF.isAnonymous, this.tenantId = FF.tenantId, this.providerData = FF.providerData.map((FF => Object.assign({}, FF))), this.metadata._copy(FF.metadata), this.stsTokenManager._assign(FF.stsTokenManager))
          }
          _clone(FF) {
            const LF = new EL(Object.assign(Object.assign({}, this), {
              auth: FF,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return LF.metadata._copy(this.metadata), LF
          }
          _onReload(FF) {
            gF(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = FF, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(FF) {
            this.reloadListener ? this.reloadListener(FF) : this.reloadUserInfo = FF
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              yF = !1;
            FF.idToken && FF.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(FF), yF = !0), LF && await dF(this), await this.auth._persistUserIfCurrent(this), yF && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const FF = await this.getIdToken();
            return await xF(this, async function(FF, LF) {
              return mF(FF, "POST", "/v1/accounts:delete", LF)
            }(this.auth, {
              idToken: FF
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
              providerData: this.providerData.map((FF => Object.assign({}, FF))),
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
          static _fromJSON(FF, LF) {
            var yF, EF, VF, UF, ZF, pF, uF, HF;
            const NF = null !== (yF = LF.displayName) && void 0 !== yF ? yF : void 0,
              rF = null !== (EF = LF.email) && void 0 !== EF ? EF : void 0,
              AF = null !== (VF = LF.phoneNumber) && void 0 !== VF ? VF : void 0,
              CF = null !== (UF = LF.photoURL) && void 0 !== UF ? UF : void 0,
              JF = null !== (ZF = LF.tenantId) && void 0 !== ZF ? ZF : void 0,
              GF = null !== (pF = LF._redirectEventId) && void 0 !== pF ? pF : void 0,
              eF = null !== (uF = LF.createdAt) && void 0 !== uF ? uF : void 0,
              bF = null !== (HF = LF.lastLoginAt) && void 0 !== HF ? HF : void 0,
              {
                uid: vF,
                emailVerified: QF,
                isAnonymous: MF,
                providerData: wF,
                stsTokenManager: aF
              } = LF;
            gF(vF && aF, FF, "internal-error");
            const RF = LL.fromJSON(this.name, aF);
            gF("string" === typeof vF, FF, "internal-error"), yL(NF, FF.name), yL(rF, FF.name), gF("boolean" === typeof QF, FF, "internal-error"), gF("boolean" === typeof MF, FF, "internal-error"), yL(AF, FF.name), yL(CF, FF.name), yL(JF, FF.name), yL(GF, FF.name), yL(eF, FF.name), yL(bF, FF.name);
            const qF = new EL({
              uid: vF,
              auth: FF,
              email: rF,
              emailVerified: QF,
              displayName: NF,
              isAnonymous: MF,
              photoURL: CF,
              phoneNumber: AF,
              tenantId: JF,
              stsTokenManager: RF,
              createdAt: eF,
              lastLoginAt: bF
            });
            return wF && Array.isArray(wF) && (qF.providerData = wF.map((FF => Object.assign({}, FF)))), GF && (qF._redirectEventId = GF), qF
          }
          static async _fromIdTokenResponse(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const EF = new LL;
            EF.updateFromServerResponse(LF);
            const VF = new EL({
              uid: LF.localId,
              auth: FF,
              stsTokenManager: EF,
              isAnonymous: yF
            });
            return await dF(VF), VF
          }
        }
        const VL = new Map;

        function UL(FF) {
          tF(FF instanceof Function, "Expected a class definition");
          let LF = VL.get(FF);
          return LF ? (tF(LF instanceof FF, "Instance stored in cache mismatched with class"), LF) : (LF = new FF, VL.set(FF, LF), LF)
        }
        class ZL {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(FF, LF) {
            this.storage[FF] = LF
          }
          async _get(FF) {
            const LF = this.storage[FF];
            return void 0 === LF ? null : LF
          }
          async _remove(FF) {
            delete this.storage[FF]
          }
          _addListener(FF, LF) {}
          _removeListener(FF, LF) {}
        }
        ZL.type = "NONE";
        const pL = ZL;

        function uL(FF, LF, yF) {
          return `firebase:${FF}:${LF}:${yF}`
        }
        class HL {
          constructor(FF, LF, yF) {
            this.persistence = FF, this.auth = LF, this.userKey = yF;
            const {
              config: EF,
              name: VF
            } = this.auth;
            this.fullUserKey = uL(this.userKey, EF.apiKey, VF), this.fullPersistenceKey = uL("persistence", EF.apiKey, VF), this.boundEventHandler = LF._onStorageEvent.bind(LF), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(FF) {
            return this.persistence._set(this.fullUserKey, FF.toJSON())
          }
          async getCurrentUser() {
            const FF = await this.persistence._get(this.fullUserKey);
            return FF ? EL._fromJSON(this.auth, FF) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(FF) {
            if (this.persistence === FF) return;
            const LF = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = FF, LF ? this.setCurrentUser(LF) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!LF.length) return new HL(UL(pL), FF, yF);
            const EF = (await Promise.all(LF.map((async FF => {
              if (await FF._isAvailable()) return FF
            })))).filter((FF => FF));
            let VF = EF[0] || UL(pL);
            const UF = uL(yF, FF.config.apiKey, FF.name);
            let ZF = null;
            for (const HF of LF) try {
              const LF = await HF._get(UF);
              if (LF) {
                const yF = EL._fromJSON(FF, LF);
                HF !== VF && (ZF = yF), VF = HF;
                break
              }
            } catch (uF) {}
            const pF = EF.filter((FF => FF._shouldAllowMigration));
            return VF._shouldAllowMigration && pF.length ? (VF = pF[0], ZF && await VF._set(UF, ZF.toJSON()), await Promise.all(LF.map((async FF => {
              if (FF !== VF) try {
                await FF._remove(UF)
              } catch (uF) {}
            }))), new HL(VF, FF, yF)) : new HL(VF, FF, yF)
          }
        }

        function NL(FF) {
          const LF = FF.toLowerCase();
          if (LF.includes("opera/") || LF.includes("opr/") || LF.includes("opios/")) return "Opera";
          if (JL(LF)) return "IEMobile";
          if (LF.includes("msie") || LF.includes("trident/")) return "IE";
          if (LF.includes("edge/")) return "Edge";
          if (rL(LF)) return "Firefox";
          if (LF.includes("silk/")) return "Silk";
          if (eL(LF)) return "Blackberry";
          if (bL(LF)) return "Webos";
          if (AL(LF)) return "Safari";
          if ((LF.includes("chrome/") || CL(LF)) && !LF.includes("edge/")) return "Chrome";
          if (GL(LF)) return "Android";
          {
            const LF = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              yF = FF.match(LF);
            if (2 === (null === yF || void 0 === yF ? void 0 : yF.length)) return yF[1]
          }
          return "Other"
        }

        function rL() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EF.O)();
          return /firefox\//i.test(FF)
        }

        function AL() {
          const FF = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EF.O)()).toLowerCase();
          return FF.includes("safari/") && !FF.includes("chrome/") && !FF.includes("crios/") && !FF.includes("android")
        }

        function CL() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EF.O)();
          return /crios\//i.test(FF)
        }

        function JL() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EF.O)();
          return /iemobile/i.test(FF)
        }

        function GL() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EF.O)();
          return /android/i.test(FF)
        }

        function eL() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EF.O)();
          return /blackberry/i.test(FF)
        }

        function bL() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EF.O)();
          return /webos/i.test(FF)
        }

        function vL() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EF.O)();
          return /iphone|ipad|ipod/i.test(FF) || /macintosh/i.test(FF) && /mobile/i.test(FF)
        }

        function QL() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EF.O)();
          return vL(FF) || GL(FF) || bL(FF) || eL(FF) || /windows phone/i.test(FF) || JL(FF)
        }

        function ML(FF) {
          let LF, yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (FF) {
            case "Browser":
              LF = NL((0, EF.O)());
              break;
            case "Worker":
              LF = `${NL((0,EF.O)())}-${FF}`;
              break;
            default:
              LF = FF
          }
          const UF = yF.length ? yF.join(",") : "FirebaseCore-web";
          return `${LF}/JsCore/${VF.h}/${UF}`
        }
        async function wL(FF, LF) {
          return mF(FF, "GET", "/v2/recaptchaConfig", cF(FF, LF))
        }

        function aL(FF) {
          return void 0 !== FF && void 0 !== FF.getResponse
        }

        function RL(FF) {
          return void 0 !== FF && void 0 !== FF.enterprise
        }
        class qL {
          constructor(FF) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === FF.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = FF.recaptchaKey.split("/")[3], this.emailPasswordEnabled = FF.recaptchaEnforcementState.some((FF => "EMAIL_PASSWORD_PROVIDER" === FF.provider && "OFF" !== FF.enforcementState))
          }
        }

        function gL(FF) {
          return new Promise(((LF, yF) => {
            const EF = document.createElement("script");
            EF.setAttribute("src", FF), EF.onload = LF, EF.onerror = FF => {
                const LF = wF("internal-error");
                LF.customData = FF, yF(LF)
              }, EF.type = "text/javascript", EF.charset = "UTF-8",
              function() {
                var FF, LF;
                return null !== (LF = null === (FF = document.getElementsByTagName("head")) || void 0 === FF ? void 0 : FF[0]) && void 0 !== LF ? LF : document
              }().appendChild(EF)
          }))
        }

        function fL(FF) {
          return `__${FF}${Math.floor(1e6*Math.random())}`
        }
        class tL {
          constructor(FF) {
            this.type = "recaptcha-enterprise", this.auth = nL(FF)
          }
          async verify() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function yF(LF, yF, EF) {
              const VF = window.grecaptcha;
              RL(VF) ? VF.enterprise.ready((() => {
                VF.enterprise.execute(LF, {
                  action: FF
                }).then((FF => {
                  yF(FF)
                })).catch((() => {
                  yF("NO_RECAPTCHA")
                }))
              })) : EF(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((FF, EF) => {
              (async function(FF) {
                if (!LF) {
                  if (null == FF.tenantId && null != FF._agentRecaptchaConfig) return FF._agentRecaptchaConfig.siteKey;
                  if (null != FF.tenantId && void 0 !== FF._tenantRecaptchaConfigs[FF.tenantId]) return FF._tenantRecaptchaConfigs[FF.tenantId].siteKey
                }
                return new Promise((async (LF, yF) => {
                  wL(FF, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((EF => {
                    if (void 0 !== EF.recaptchaKey) {
                      const yF = new qL(EF);
                      return null == FF.tenantId ? FF._agentRecaptchaConfig = yF : FF._tenantRecaptchaConfigs[FF.tenantId] = yF, LF(yF.siteKey)
                    }
                    yF(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((FF => {
                    yF(FF)
                  }))
                }))
              })(this.auth).then((VF => {
                if (!LF && RL(window.grecaptcha)) yF(VF, FF, EF);
                else {
                  if ("undefined" === typeof window) return void EF(new Error("RecaptchaVerifier is only supported in browser"));
                  gL("https://www.google.com/recaptcha/enterprise.js?render=" + VF).then((() => {
                    yF(VF, FF, EF)
                  })).catch((FF => {
                    EF(FF)
                  }))
                }
              })).catch((FF => {
                EF(FF)
              }))
            }))
          }
        }
        async function XL(FF, LF, yF) {
          let EF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const VF = new tL(FF);
          let UF;
          try {
            UF = await VF.verify(yF)
          } catch (pF) {
            UF = await VF.verify(yF, !0)
          }
          const ZF = Object.assign({}, LF);
          return EF ? Object.assign(ZF, {
            captchaResp: UF
          }) : Object.assign(ZF, {
            captchaResponse: UF
          }), Object.assign(ZF, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(ZF, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), ZF
        }
        class kL {
          constructor(FF) {
            this.auth = FF, this.queue = []
          }
          pushCallback(FF, LF) {
            const yF = LF => new Promise(((yF, EF) => {
              try {
                yF(FF(LF))
              } catch (VF) {
                EF(VF)
              }
            }));
            yF.onAbort = LF, this.queue.push(yF);
            const EF = this.queue.length - 1;
            return () => {
              this.queue[EF] = () => Promise.resolve()
            }
          }
          async runMiddleware(FF) {
            if (this.auth.currentUser === FF) return;
            const LF = [];
            try {
              for (const yF of this.queue) await yF(FF), yF.onAbort && LF.push(yF.onAbort)
            } catch (yF) {
              LF.reverse();
              for (const FF of LF) try {
                FF()
              } catch (EF) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === yF || void 0 === yF ? void 0 : yF.message
              })
            }
          }
        }
        class PL {
          constructor(FF, LF, yF, EF) {
            this.app = FF, this.heartbeatServiceProvider = LF, this.appCheckServiceProvider = yF, this.config = EF, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new IL(this), this.idTokenSubscription = new IL(this), this.beforeStateQueue = new kL(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = eF, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = FF.name, this.clientVersion = EF.sdkClientVersion
          }
          _initializeWithPersistence(FF, LF) {
            return LF && (this._popupRedirectResolver = UL(LF)), this._initializationPromise = this.queue((async () => {
              var yF, EF;
              if (!this._deleted && (this.persistenceManager = await HL.create(this, FF), !this._deleted)) {
                if (null === (yF = this._popupRedirectResolver) || void 0 === yF ? void 0 : yF._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (VF) {}
                await this.initializeCurrentUser(LF), this.lastNotifiedUid = (null === (EF = this.currentUser) || void 0 === EF ? void 0 : EF.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const FF = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || FF ? this.currentUser && FF && this.currentUser.uid === FF.uid ? (this._currentUser._assign(FF), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(FF, !0) : void 0
          }
          async initializeCurrentUser(FF) {
            var LF;
            const yF = await this.assertedPersistence.getCurrentUser();
            let EF = yF,
              VF = !1;
            if (FF && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const yF = null === (LF = this.redirectUser) || void 0 === LF ? void 0 : LF._redirectEventId,
                UF = null === EF || void 0 === EF ? void 0 : EF._redirectEventId,
                ZF = await this.tryRedirectSignIn(FF);
              yF && yF !== UF || !(null === ZF || void 0 === ZF ? void 0 : ZF.user) || (EF = ZF.user, VF = !0)
            }
            if (!EF) return this.directlySetCurrentUser(null);
            if (!EF._redirectEventId) {
              if (VF) try {
                await this.beforeStateQueue.runMiddleware(EF)
              } catch (UF) {
                EF = yF, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(UF)))
              }
              return EF ? this.reloadAndSetCurrentUserOrClear(EF) : this.directlySetCurrentUser(null)
            }
            return gF(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === EF._redirectEventId ? this.directlySetCurrentUser(EF) : this.reloadAndSetCurrentUserOrClear(EF)
          }
          async tryRedirectSignIn(FF) {
            let LF = null;
            try {
              LF = await this._popupRedirectResolver._completeRedirectFn(this, FF, !0)
            } catch (yF) {
              await this._setRedirectUser(null)
            }
            return LF
          }
          async reloadAndSetCurrentUserOrClear(FF) {
            try {
              await dF(FF)
            } catch (LF) {
              if ("auth/network-request-failed" !== (null === LF || void 0 === LF ? void 0 : LF.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(FF)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const FF = navigator;
              return FF.languages && FF.languages[0] || FF.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(FF) {
            const LF = FF ? (0, EF.L)(FF) : null;
            return LF && gF(LF.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(LF && LF._clone(this))
          }
          async _updateCurrentUser(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return FF && gF(this.tenantId === FF.tenantId, this, "tenant-id-mismatch"), LF || await this.beforeStateQueue.runMiddleware(FF), this.queue((async () => {
              await this.directlySetCurrentUser(FF), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(FF) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(UL(FF))
            }))
          }
          async initializeRecaptchaConfig() {
            const FF = await wL(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              LF = new qL(FF);
            if (null == this.tenantId ? this._agentRecaptchaConfig = LF : this._tenantRecaptchaConfigs[this.tenantId] = LF, LF.emailPasswordEnabled) {
              new tL(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(FF) {
            this._errorFactory = new EF.g("auth", "Firebase", FF())
          }
          onAuthStateChanged(FF, LF, yF) {
            return this.registerStateListener(this.authStateSubscription, FF, LF, yF)
          }
          beforeAuthStateChanged(FF, LF) {
            return this.beforeStateQueue.pushCallback(FF, LF)
          }
          onIdTokenChanged(FF, LF, yF) {
            return this.registerStateListener(this.idTokenSubscription, FF, LF, yF)
          }
          toJSON() {
            var FF;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (FF = this._currentUser) || void 0 === FF ? void 0 : FF.toJSON()
            }
          }
          async _setRedirectUser(FF, LF) {
            const yF = await this.getOrInitRedirectPersistenceManager(LF);
            return null === FF ? yF.removeCurrentUser() : yF.setCurrentUser(FF)
          }
          async getOrInitRedirectPersistenceManager(FF) {
            if (!this.redirectPersistenceManager) {
              const LF = FF && UL(FF) || this._popupRedirectResolver;
              gF(LF, this, "argument-error"), this.redirectPersistenceManager = await HL.create(this, [UL(LF._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(FF) {
            var LF, yF;
            return this._isInitialized && await this.queue((async () => {})), (null === (LF = this._currentUser) || void 0 === LF ? void 0 : LF._redirectEventId) === FF ? this._currentUser : (null === (yF = this.redirectUser) || void 0 === yF ? void 0 : yF._redirectEventId) === FF ? this.redirectUser : null
          }
          async _persistUserIfCurrent(FF) {
            if (FF === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(FF)))
          }
          _notifyListenersIfCurrent(FF) {
            FF === this.currentUser && this.notifyAuthListeners()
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
            var FF, LF;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const yF = null !== (LF = null === (FF = this.currentUser) || void 0 === FF ? void 0 : FF.uid) && void 0 !== LF ? LF : null;
            this.lastNotifiedUid !== yF && (this.lastNotifiedUid = yF, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(FF, LF, yF, EF) {
            if (this._deleted) return () => {};
            const VF = "function" === typeof LF ? LF : LF.next.bind(LF),
              UF = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return gF(UF, this, "internal-error"), UF.then((() => VF(this.currentUser))), "function" === typeof LF ? FF.addObserver(LF, yF, EF) : FF.addObserver(LF)
          }
          async directlySetCurrentUser(FF) {
            this.currentUser && this.currentUser !== FF && this._currentUser._stopProactiveRefresh(), FF && this.isProactiveRefreshEnabled && FF._startProactiveRefresh(), this.currentUser = FF, FF ? await this.assertedPersistence.setCurrentUser(FF) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(FF) {
            return this.operations = this.operations.then(FF, FF), this.operations
          }
          get assertedPersistence() {
            return gF(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(FF) {
            FF && !this.frameworks.includes(FF) && (this.frameworks.push(FF), this.frameworks.sort(), this.clientVersion = ML(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var FF;
            const LF = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (LF["X-Firebase-gmpid"] = this.app.options.appId);
            const yF = await (null === (FF = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === FF ? void 0 : FF.getHeartbeatsHeader());
            yF && (LF["X-Firebase-Client"] = yF);
            const EF = await this._getAppCheckToken();
            return EF && (LF["X-Firebase-AppCheck"] = EF), LF
          }
          async _getAppCheckToken() {
            var FF;
            const LF = await (null === (FF = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === FF ? void 0 : FF.getToken());
            return (null === LF || void 0 === LF ? void 0 : LF.error) && function(FF) {
              if (vF.logLevel <= ZF.d.WARN) {
                for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
                vF.warn(`Auth (${VF.h}): ${FF}`, ...yF)
              }
            }(`Error while retrieving App Check token: ${LF.error}`), null === LF || void 0 === LF ? void 0 : LF.token
          }
        }

        function nL(FF) {
          return (0, EF.L)(FF)
        }
        class IL {
          constructor(FF) {
            this.auth = FF, this.observer = null, this.addObserver = (0, EF.v)((FF => this.observer = FF))
          }
          get next() {
            return gF(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function DL(FF, LF) {
          const yF = (0, VF.w)(FF, "auth");
          if (yF.isInitialized()) {
            const FF = yF.getImmediate(),
              VF = yF.getOptions();
            if ((0, EF.y)(VF, null !== LF && void 0 !== LF ? LF : {})) return FF;
            MF(FF, "already-initialized")
          }
          return yF.initialize({
            options: LF
          })
        }

        function WL(FF, LF, yF) {
          const EF = nL(FF);
          gF(EF._canInitEmulator, EF, "emulator-config-failed"), gF(/^https?:\/\//.test(LF), EF, "invalid-emulator-scheme");
          const VF = !!(null === yF || void 0 === yF ? void 0 : yF.disableWarnings),
            UF = KL(LF),
            {
              host: ZF,
              port: pF
            } = function(FF) {
              const LF = KL(FF),
                yF = /(\/\/)?([^?#/]+)/.exec(FF.substr(LF.length));
              if (!yF) return {
                host: "",
                port: null
              };
              const EF = yF[2].split("@").pop() || "",
                VF = /^(\[[^\]]+\])(:|$)/.exec(EF);
              if (VF) {
                const FF = VF[1];
                return {
                  host: FF,
                  port: cL(EF.substr(FF.length + 1))
                }
              } {
                const [FF, LF] = EF.split(":");
                return {
                  host: FF,
                  port: cL(LF)
                }
              }
            }(LF),
            uF = null === pF ? "" : `:${pF}`;
          EF.config.emulator = {
            url: `${UF}//${ZF}${uF}/`
          }, EF.settings.appVerificationDisabledForTesting = !0, EF.emulatorConfig = Object.freeze({
            host: ZF,
            port: pF,
            protocol: UF.replace(":", ""),
            options: Object.freeze({
              disableWarnings: VF
            })
          }), VF || function() {
            function FF() {
              const FF = document.createElement("p"),
                LF = FF.style;
              FF.innerText = "Running in emulator mode. Do not use with production credentials.", LF.position = "fixed", LF.width = "100%", LF.backgroundColor = "#ffffff", LF.border = ".1em solid #000000", LF.color = "#b50000", LF.bottom = "0px", LF.left = "0px", LF.margin = "0px", LF.zIndex = "10000", LF.textAlign = "center", FF.classList.add("firebase-emulator-warning"), document.body.appendChild(FF)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", FF) : FF())
          }()
        }

        function KL(FF) {
          const LF = FF.indexOf(":");
          return LF < 0 ? "" : FF.substr(0, LF + 1)
        }

        function cL(FF) {
          if (!FF) return null;
          const LF = Number(FF);
          return isNaN(LF) ? null : LF
        }
        class mL {
          constructor(FF, LF) {
            this.providerId = FF, this.signInMethod = LF
          }
          toJSON() {
            return fF("not implemented")
          }
          _getIdTokenResponse(FF) {
            return fF("not implemented")
          }
          _linkToIdToken(FF, LF) {
            return fF("not implemented")
          }
          _getReauthenticationResolver(FF) {
            return fF("not implemented")
          }
        }
        async function hL(FF, LF) {
          return mF(FF, "POST", "/v1/accounts:resetPassword", cF(FF, LF))
        }
        async function zL(FF, LF) {
          return mF(FF, "POST", "/v1/accounts:update", LF)
        }
        async function BL(FF, LF) {
          return zF(FF, "POST", "/v1/accounts:signInWithPassword", cF(FF, LF))
        }
        async function oL(FF, LF) {
          return mF(FF, "POST", "/v1/accounts:sendOobCode", cF(FF, LF))
        }
        async function sL(FF, LF) {
          return oL(FF, LF)
        }
        async function SL(FF, LF) {
          return oL(FF, LF)
        }
        class lL extends mL {
          constructor(FF, LF, yF) {
            let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", yF), this._email = FF, this._password = LF, this._tenantId = EF
          }
          static _fromEmailAndPassword(FF, LF) {
            return new lL(FF, LF, "password")
          }
          static _fromEmailAndCode(FF, LF) {
            return new lL(FF, LF, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(FF) {
            const LF = "string" === typeof FF ? JSON.parse(FF) : FF;
            if ((null === LF || void 0 === LF ? void 0 : LF.email) && (null === LF || void 0 === LF ? void 0 : LF.password)) {
              if ("password" === LF.signInMethod) return this._fromEmailAndPassword(LF.email, LF.password);
              if ("emailLink" === LF.signInMethod) return this._fromEmailAndCode(LF.email, LF.password, LF.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(FF) {
            var LF;
            switch (this.signInMethod) {
              case "password":
                const yF = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (LF = FF._getRecaptchaConfig()) || void 0 === LF ? void 0 : LF.emailPasswordEnabled) {
                  const LF = await XL(FF, yF, "signInWithPassword");
                  return BL(FF, LF)
                }
                return BL(FF, yF).catch((async LF => {
                  if ("auth/missing-recaptcha-token" === LF.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const LF = await XL(FF, yF, "signInWithPassword");
                    return BL(FF, LF)
                  }
                  return Promise.reject(LF)
                }));
              case "emailLink":
                return async function(FF, LF) {
                  return zF(FF, "POST", "/v1/accounts:signInWithEmailLink", cF(FF, LF))
                }(FF, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                MF(FF, "internal-error")
            }
          }
          async _linkToIdToken(FF, LF) {
            switch (this.signInMethod) {
              case "password":
                return zL(FF, {
                  idToken: LF,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(FF, LF) {
                  return zF(FF, "POST", "/v1/accounts:signInWithEmailLink", cF(FF, LF))
                }(FF, {
                  idToken: LF,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                MF(FF, "internal-error")
            }
          }
          _getReauthenticationResolver(FF) {
            return this._getIdTokenResponse(FF)
          }
        }
        async function OL(FF, LF) {
          return zF(FF, "POST", "/v1/accounts:signInWithIdp", cF(FF, LF))
        }
        class jL extends mL {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(FF) {
            const LF = new jL(FF.providerId, FF.signInMethod);
            return FF.idToken || FF.accessToken ? (FF.idToken && (LF.idToken = FF.idToken), FF.accessToken && (LF.accessToken = FF.accessToken), FF.nonce && !FF.pendingToken && (LF.nonce = FF.nonce), FF.pendingToken && (LF.pendingToken = FF.pendingToken)) : FF.oauthToken && FF.oauthTokenSecret ? (LF.accessToken = FF.oauthToken, LF.secret = FF.oauthTokenSecret) : MF("argument-error"), LF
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
          static fromJSON(FF) {
            const LF = "string" === typeof FF ? JSON.parse(FF) : FF,
              {
                providerId: yF,
                signInMethod: EF
              } = LF,
              VF = UF(LF, ["providerId", "signInMethod"]);
            if (!yF || !EF) return null;
            const ZF = new jL(yF, EF);
            return ZF.idToken = VF.idToken || void 0, ZF.accessToken = VF.accessToken || void 0, ZF.secret = VF.secret, ZF.nonce = VF.nonce, ZF.pendingToken = VF.pendingToken || null, ZF
          }
          _getIdTokenResponse(FF) {
            return OL(FF, this.buildRequest())
          }
          _linkToIdToken(FF, LF) {
            const yF = this.buildRequest();
            return yF.idToken = LF, OL(FF, yF)
          }
          _getReauthenticationResolver(FF) {
            const LF = this.buildRequest();
            return LF.autoCreate = !1, OL(FF, LF)
          }
          buildRequest() {
            const FF = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) FF.pendingToken = this.pendingToken;
            else {
              const LF = {};
              this.idToken && (LF.id_token = this.idToken), this.accessToken && (LF.access_token = this.accessToken), this.secret && (LF.oauth_token_secret = this.secret), LF.providerId = this.providerId, this.nonce && !this.pendingToken && (LF.nonce = this.nonce), FF.postBody = (0, EF.ob)(LF)
            }
            return FF
          }
        }
        const YL = {
          USER_NOT_FOUND: "user-not-found"
        };
        class xL extends mL {
          constructor(FF) {
            super("phone", "phone"), this.params = FF
          }
          static _fromVerification(FF, LF) {
            return new xL({
              verificationId: FF,
              verificationCode: LF
            })
          }
          static _fromTokenResponse(FF, LF) {
            return new xL({
              phoneNumber: FF,
              temporaryProof: LF
            })
          }
          _getIdTokenResponse(FF) {
            return async function(FF, LF) {
              return zF(FF, "POST", "/v1/accounts:signInWithPhoneNumber", cF(FF, LF))
            }(FF, this._makeVerificationRequest())
          }
          _linkToIdToken(FF, LF) {
            return async function(FF, LF) {
              const yF = await zF(FF, "POST", "/v1/accounts:signInWithPhoneNumber", cF(FF, LF));
              if (yF.temporaryProof) throw sF(FF, "account-exists-with-different-credential", yF);
              return yF
            }(FF, Object.assign({
              idToken: LF
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(FF) {
            return async function(FF, LF) {
              return zF(FF, "POST", "/v1/accounts:signInWithPhoneNumber", cF(FF, Object.assign(Object.assign({}, LF), {
                operation: "REAUTH"
              })), YL)
            }(FF, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: FF,
              phoneNumber: LF,
              verificationId: yF,
              verificationCode: EF
            } = this.params;
            return FF && LF ? {
              temporaryProof: FF,
              phoneNumber: LF
            } : {
              sessionInfo: yF,
              code: EF
            }
          }
          toJSON() {
            const FF = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (FF.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (FF.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (FF.verificationCode = this.params.verificationCode), this.params.verificationId && (FF.verificationId = this.params.verificationId), FF
          }
          static fromJSON(FF) {
            "string" === typeof FF && (FF = JSON.parse(FF));
            const {
              verificationId: LF,
              verificationCode: yF,
              phoneNumber: EF,
              temporaryProof: VF
            } = FF;
            return yF || LF || EF || VF ? new xL({
              verificationId: LF,
              verificationCode: yF,
              phoneNumber: EF,
              temporaryProof: VF
            }) : null
          }
        }
        class TL {
          constructor(FF) {
            var LF, yF, VF, UF, ZF, pF;
            const uF = (0, EF.kb)((0, EF.A)(FF)),
              HF = null !== (LF = uF.apiKey) && void 0 !== LF ? LF : null,
              NF = null !== (yF = uF.oobCode) && void 0 !== yF ? yF : null,
              rF = function(FF) {
                switch (FF) {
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
              }(null !== (VF = uF.mode) && void 0 !== VF ? VF : null);
            gF(HF && NF && rF, "argument-error"), this.apiKey = HF, this.operation = rF, this.code = NF, this.continueUrl = null !== (UF = uF.continueUrl) && void 0 !== UF ? UF : null, this.languageCode = null !== (ZF = uF.languageCode) && void 0 !== ZF ? ZF : null, this.tenantId = null !== (pF = uF.tenantId) && void 0 !== pF ? pF : null
          }
          static parseLink(FF) {
            const LF = function(FF) {
              const LF = (0, EF.kb)((0, EF.A)(FF)).link,
                yF = LF ? (0, EF.kb)((0, EF.A)(LF)).deep_link_id : null,
                VF = (0, EF.kb)((0, EF.A)(FF)).deep_link_id;
              return (VF ? (0, EF.kb)((0, EF.A)(VF)).link : null) || VF || yF || LF || FF
            }(FF);
            try {
              return new TL(LF)
            } catch (yF) {
              return null
            }
          }
        }

        function iL(FF) {
          return TL.parseLink(FF)
        }
        class dL {
          constructor() {
            this.providerId = dL.PROVIDER_ID
          }
          static credential(FF, LF) {
            return lL._fromEmailAndPassword(FF, LF)
          }
          static credentialWithLink(FF, LF) {
            const yF = TL.parseLink(LF);
            return gF(yF, "argument-error"), lL._fromEmailAndCode(FF, yF.code, yF.tenantId)
          }
        }
        dL.PROVIDER_ID = "password", dL.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", dL.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class Fy {
          constructor(FF) {
            this.providerId = FF, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(FF) {
            this.defaultLanguageCode = FF
          }
          setCustomParameters(FF) {
            return this.customParameters = FF, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class Ly extends Fy {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(FF) {
            return this.scopes.includes(FF) || this.scopes.push(FF), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class yy extends Ly {
          static credentialFromJSON(FF) {
            const LF = "string" === typeof FF ? JSON.parse(FF) : FF;
            return gF("providerId" in LF && "signInMethod" in LF, "argument-error"), jL._fromParams(LF)
          }
          credential(FF) {
            return this._credential(Object.assign(Object.assign({}, FF), {
              nonce: FF.rawNonce
            }))
          }
          _credential(FF) {
            return gF(FF.idToken || FF.accessToken, "argument-error"), jL._fromParams(Object.assign(Object.assign({}, FF), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(FF) {
            return yy.oauthCredentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return yy.oauthCredentialFromTaggedObject(FF.customData || {})
          }
          static oauthCredentialFromTaggedObject(FF) {
            let {
              _tokenResponse: LF
            } = FF;
            if (!LF) return null;
            const {
              oauthIdToken: yF,
              oauthAccessToken: EF,
              oauthTokenSecret: VF,
              pendingToken: UF,
              nonce: ZF,
              providerId: pF
            } = LF;
            if (!EF && !VF && !yF && !UF) return null;
            if (!pF) return null;
            try {
              return new yy(pF)._credential({
                idToken: yF,
                accessToken: EF,
                nonce: ZF,
                pendingToken: UF
              })
            } catch (uF) {
              return null
            }
          }
        }
        class Ey extends Ly {
          constructor() {
            super("facebook.com")
          }
          static credential(FF) {
            return jL._fromParams({
              providerId: Ey.PROVIDER_ID,
              signInMethod: Ey.FACEBOOK_SIGN_IN_METHOD,
              accessToken: FF
            })
          }
          static credentialFromResult(FF) {
            return Ey.credentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return Ey.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: LF
            } = FF;
            if (!LF || !("oauthAccessToken" in LF)) return null;
            if (!LF.oauthAccessToken) return null;
            try {
              return Ey.credential(LF.oauthAccessToken)
            } catch (yF) {
              return null
            }
          }
        }
        Ey.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Ey.PROVIDER_ID = "facebook.com";
        class Vy extends Ly {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(FF, LF) {
            return jL._fromParams({
              providerId: Vy.PROVIDER_ID,
              signInMethod: Vy.GOOGLE_SIGN_IN_METHOD,
              idToken: FF,
              accessToken: LF
            })
          }
          static credentialFromResult(FF) {
            return Vy.credentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return Vy.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: LF
            } = FF;
            if (!LF) return null;
            const {
              oauthIdToken: yF,
              oauthAccessToken: EF
            } = LF;
            if (!yF && !EF) return null;
            try {
              return Vy.credential(yF, EF)
            } catch (VF) {
              return null
            }
          }
        }
        Vy.GOOGLE_SIGN_IN_METHOD = "google.com", Vy.PROVIDER_ID = "google.com";
        class Uy extends Ly {
          constructor() {
            super("github.com")
          }
          static credential(FF) {
            return jL._fromParams({
              providerId: Uy.PROVIDER_ID,
              signInMethod: Uy.GITHUB_SIGN_IN_METHOD,
              accessToken: FF
            })
          }
          static credentialFromResult(FF) {
            return Uy.credentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return Uy.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: LF
            } = FF;
            if (!LF || !("oauthAccessToken" in LF)) return null;
            if (!LF.oauthAccessToken) return null;
            try {
              return Uy.credential(LF.oauthAccessToken)
            } catch (yF) {
              return null
            }
          }
        }
        Uy.GITHUB_SIGN_IN_METHOD = "github.com", Uy.PROVIDER_ID = "github.com";
        class Zy extends mL {
          constructor(FF, LF) {
            super(FF, FF), this.pendingToken = LF
          }
          _getIdTokenResponse(FF) {
            return OL(FF, this.buildRequest())
          }
          _linkToIdToken(FF, LF) {
            const yF = this.buildRequest();
            return yF.idToken = LF, OL(FF, yF)
          }
          _getReauthenticationResolver(FF) {
            const LF = this.buildRequest();
            return LF.autoCreate = !1, OL(FF, LF)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(FF) {
            const LF = "string" === typeof FF ? JSON.parse(FF) : FF,
              {
                providerId: yF,
                signInMethod: EF,
                pendingToken: VF
              } = LF;
            return yF && EF && VF && yF === EF ? new Zy(yF, VF) : null
          }
          static _create(FF, LF) {
            return new Zy(FF, LF)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class py extends Fy {
          constructor(FF) {
            gF(FF.startsWith("saml."), "argument-error"), super(FF)
          }
          static credentialFromResult(FF) {
            return py.samlCredentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return py.samlCredentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromJSON(FF) {
            const LF = Zy.fromJSON(FF);
            return gF(LF, "argument-error"), LF
          }
          static samlCredentialFromTaggedObject(FF) {
            let {
              _tokenResponse: LF
            } = FF;
            if (!LF) return null;
            const {
              pendingToken: yF,
              providerId: EF
            } = LF;
            if (!yF || !EF) return null;
            try {
              return Zy._create(EF, yF)
            } catch (VF) {
              return null
            }
          }
        }
        class uy extends Ly {
          constructor() {
            super("twitter.com")
          }
          static credential(FF, LF) {
            return jL._fromParams({
              providerId: uy.PROVIDER_ID,
              signInMethod: uy.TWITTER_SIGN_IN_METHOD,
              oauthToken: FF,
              oauthTokenSecret: LF
            })
          }
          static credentialFromResult(FF) {
            return uy.credentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return uy.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: LF
            } = FF;
            if (!LF) return null;
            const {
              oauthAccessToken: yF,
              oauthTokenSecret: EF
            } = LF;
            if (!yF || !EF) return null;
            try {
              return uy.credential(yF, EF)
            } catch (VF) {
              return null
            }
          }
        }
        async function Hy(FF, LF) {
          return zF(FF, "POST", "/v1/accounts:signUp", cF(FF, LF))
        }
        uy.TWITTER_SIGN_IN_METHOD = "twitter.com", uy.PROVIDER_ID = "twitter.com";
        class Ny {
          constructor(FF) {
            this.user = FF.user, this.providerId = FF.providerId, this._tokenResponse = FF._tokenResponse, this.operationType = FF.operationType
          }
          static async _fromIdTokenResponse(FF, LF, yF) {
            let EF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const VF = await EL._fromIdTokenResponse(FF, yF, EF),
              UF = ry(yF);
            return new Ny({
              user: VF,
              providerId: UF,
              _tokenResponse: yF,
              operationType: LF
            })
          }
          static async _forOperation(FF, LF, yF) {
            await FF._updateTokensIfNecessary(yF, !0);
            const EF = ry(yF);
            return new Ny({
              user: FF,
              providerId: EF,
              _tokenResponse: yF,
              operationType: LF
            })
          }
        }

        function ry(FF) {
          return FF.providerId ? FF.providerId : "phoneNumber" in FF ? "phone" : null
        }
        async function Ay(FF) {
          var LF;
          const yF = nL(FF);
          if (await yF._initializationPromise, null === (LF = yF.currentUser) || void 0 === LF ? void 0 : LF.isAnonymous) return new Ny({
            user: yF.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const EF = await Hy(yF, {
              returnSecureToken: !0
            }),
            VF = await Ny._fromIdTokenResponse(yF, "signIn", EF, !0);
          return await yF._updateCurrentUser(VF.user), VF
        }
        class Cy extends EF.h {
          constructor(FF, LF, yF, EF) {
            var VF;
            super(LF.code, LF.message), this.operationType = yF, this.user = EF, Object.setPrototypeOf(this, Cy.prototype), this.customData = {
              appName: FF.name,
              tenantId: null !== (VF = FF.tenantId) && void 0 !== VF ? VF : void 0,
              _serverResponse: LF.customData._serverResponse,
              operationType: yF
            }
          }
          static _fromErrorAndOperation(FF, LF, yF, EF) {
            return new Cy(FF, LF, yF, EF)
          }
        }

        function Jy(FF, LF, yF, EF) {
          return ("reauthenticate" === LF ? yF._getReauthenticationResolver(FF) : yF._getIdTokenResponse(FF)).catch((yF => {
            if ("auth/multi-factor-auth-required" === yF.code) throw Cy._fromErrorAndOperation(FF, yF, LF, EF);
            throw yF
          }))
        }

        function Gy(FF) {
          return new Set(FF.map((FF => {
            let {
              providerId: LF
            } = FF;
            return LF
          })).filter((FF => !!FF)))
        }
        async function ey(FF, LF) {
          const yF = (0, EF.L)(FF);
          await vy(!0, yF, LF);
          const {
            providerUserInfo: VF
          } = await async function(FF, LF) {
            return mF(FF, "POST", "/v1/accounts:update", LF)
          }(yF.auth, {
            idToken: await yF.getIdToken(),
            deleteProvider: [LF]
          }), UF = Gy(VF || []);
          return yF.providerData = yF.providerData.filter((FF => UF.has(FF.providerId))), UF.has("phone") || (yF.phoneNumber = null), await yF.auth._persistUserIfCurrent(yF), yF
        }
        async function by(FF, LF) {
          let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const EF = await xF(FF, LF._linkToIdToken(FF.auth, await FF.getIdToken()), yF);
          return Ny._forOperation(FF, "link", EF)
        }
        async function vy(FF, LF, yF) {
          await dF(LF);
          const EF = !1 === FF ? "provider-already-linked" : "no-such-provider";
          gF(Gy(LF.providerData).has(yF) === FF, LF.auth, EF)
        }
        async function Qy(FF, LF) {
          let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: EF
          } = FF, VF = "reauthenticate";
          try {
            const UF = await xF(FF, Jy(EF, VF, LF, FF), yF);
            gF(UF.idToken, EF, "internal-error");
            const ZF = YF(UF.idToken);
            gF(ZF, EF, "internal-error");
            const {
              sub: pF
            } = ZF;
            return gF(FF.uid === pF, EF, "user-mismatch"), Ny._forOperation(FF, VF, UF)
          } catch (UF) {
            throw "auth/user-not-found" === (null === UF || void 0 === UF ? void 0 : UF.code) && MF(EF, "user-mismatch"), UF
          }
        }
        async function My(FF, LF) {
          let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const EF = "signIn",
            VF = await Jy(FF, EF, LF),
            UF = await Ny._fromIdTokenResponse(FF, EF, VF);
          return yF || await FF._updateCurrentUser(UF.user), UF
        }
        async function wy(FF, LF) {
          return My(nL(FF), LF)
        }
        async function ay(FF, LF) {
          const yF = (0, EF.L)(FF);
          return await vy(!1, yF, LF.providerId), by(yF, LF)
        }
        async function Ry(FF, LF) {
          return Qy((0, EF.L)(FF), LF)
        }
        async function qy(FF, LF) {
          const yF = nL(FF),
            EF = await async function(FF, LF) {
              return zF(FF, "POST", "/v1/accounts:signInWithCustomToken", cF(FF, LF))
            }(yF, {
              token: LF,
              returnSecureToken: !0
            }), VF = await Ny._fromIdTokenResponse(yF, "signIn", EF);
          return await yF._updateCurrentUser(VF.user), VF
        }
        class gy {
          constructor(FF, LF) {
            this.factorId = FF, this.uid = LF.mfaEnrollmentId, this.enrollmentTime = new Date(LF.enrolledAt).toUTCString(), this.displayName = LF.displayName
          }
          static _fromServerResponse(FF, LF) {
            return "phoneInfo" in LF ? fy._fromServerResponse(FF, LF) : "totpInfo" in LF ? ty._fromServerResponse(FF, LF) : MF(FF, "internal-error")
          }
        }
        class fy extends gy {
          constructor(FF) {
            super("phone", FF), this.phoneNumber = FF.phoneInfo
          }
          static _fromServerResponse(FF, LF) {
            return new fy(LF)
          }
        }
        class ty extends gy {
          constructor(FF) {
            super("totp", FF)
          }
          static _fromServerResponse(FF, LF) {
            return new ty(LF)
          }
        }

        function Xy(FF, LF, yF) {
          var EF;
          gF((null === (EF = yF.url) || void 0 === EF ? void 0 : EF.length) > 0, FF, "invalid-continue-uri"), gF("undefined" === typeof yF.dynamicLinkDomain || yF.dynamicLinkDomain.length > 0, FF, "invalid-dynamic-link-domain"), LF.continueUrl = yF.url, LF.dynamicLinkDomain = yF.dynamicLinkDomain, LF.canHandleCodeInApp = yF.handleCodeInApp, yF.iOS && (gF(yF.iOS.bundleId.length > 0, FF, "missing-ios-bundle-id"), LF.iOSBundleId = yF.iOS.bundleId), yF.android && (gF(yF.android.packageName.length > 0, FF, "missing-android-pkg-name"), LF.androidInstallApp = yF.android.installApp, LF.androidMinimumVersionCode = yF.android.minimumVersion, LF.androidPackageName = yF.android.packageName)
        }
        async function ky(FF, LF, yF) {
          var EF;
          const VF = nL(FF),
            UF = {
              requestType: "PASSWORD_RESET",
              email: LF,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (EF = VF._getRecaptchaConfig()) || void 0 === EF ? void 0 : EF.emailPasswordEnabled) {
            const FF = await XL(VF, UF, "getOobCode", !0);
            yF && Xy(VF, FF, yF), await sL(VF, FF)
          } else yF && Xy(VF, UF, yF), await sL(VF, UF).catch((async FF => {
            if ("auth/missing-recaptcha-token" !== FF.code) return Promise.reject(FF);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const FF = await XL(VF, UF, "getOobCode", !0);
              yF && Xy(VF, FF, yF), await sL(VF, FF)
            }
          }))
        }
        async function Py(FF, LF, yF) {
          await hL((0, EF.L)(FF), {
            oobCode: LF,
            newPassword: yF
          })
        }
        async function ny(FF, LF) {
          await async function(FF, LF) {
            return mF(FF, "POST", "/v1/accounts:update", cF(FF, LF))
          }((0, EF.L)(FF), {
            oobCode: LF
          })
        }
        async function Iy(FF, LF) {
          const yF = (0, EF.L)(FF),
            VF = await hL(yF, {
              oobCode: LF
            }),
            UF = VF.requestType;
          switch (gF(UF, yF, "internal-error"), UF) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              gF(VF.newEmail, yF, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              gF(VF.mfaInfo, yF, "internal-error");
            default:
              gF(VF.email, yF, "internal-error")
          }
          let ZF = null;
          return VF.mfaInfo && (ZF = gy._fromServerResponse(nL(yF), VF.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === VF.requestType ? VF.newEmail : VF.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === VF.requestType ? VF.email : VF.newEmail) || null,
              multiFactorInfo: ZF
            },
            operation: UF
          }
        }
        async function Dy(FF, LF) {
          const {
            data: yF
          } = await Iy((0, EF.L)(FF), LF);
          return yF.email
        }
        async function Wy(FF, LF, yF) {
          var EF;
          const VF = nL(FF),
            UF = {
              returnSecureToken: !0,
              email: LF,
              password: yF,
              clientType: "CLIENT_TYPE_WEB"
            };
          let ZF;
          if (null === (EF = VF._getRecaptchaConfig()) || void 0 === EF ? void 0 : EF.emailPasswordEnabled) {
            const FF = await XL(VF, UF, "signUpPassword");
            ZF = Hy(VF, FF)
          } else ZF = Hy(VF, UF).catch((async FF => {
            if ("auth/missing-recaptcha-token" === FF.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const FF = await XL(VF, UF, "signUpPassword");
              return Hy(VF, FF)
            }
            return Promise.reject(FF)
          }));
          const pF = await ZF.catch((FF => Promise.reject(FF))),
            uF = await Ny._fromIdTokenResponse(VF, "signIn", pF);
          return await VF._updateCurrentUser(uF.user), uF
        }

        function Ky(FF, LF, yF) {
          return wy((0, EF.L)(FF), dL.credential(LF, yF))
        }
        async function cy(FF, LF, yF) {
          var EF;
          const VF = nL(FF),
            UF = {
              requestType: "EMAIL_SIGNIN",
              email: LF,
              clientType: "CLIENT_TYPE_WEB"
            };

          function ZF(FF, LF) {
            gF(LF.handleCodeInApp, VF, "argument-error"), LF && Xy(VF, FF, LF)
          }
          if (null === (EF = VF._getRecaptchaConfig()) || void 0 === EF ? void 0 : EF.emailPasswordEnabled) {
            const FF = await XL(VF, UF, "getOobCode", !0);
            ZF(FF, yF), await SL(VF, FF)
          } else ZF(UF, yF), await SL(VF, UF).catch((async FF => {
            if ("auth/missing-recaptcha-token" !== FF.code) return Promise.reject(FF);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const FF = await XL(VF, UF, "getOobCode", !0);
              ZF(FF, yF), await SL(VF, FF)
            }
          }))
        }

        function my(FF, LF) {
          const yF = TL.parseLink(LF);
          return "EMAIL_SIGNIN" === (null === yF || void 0 === yF ? void 0 : yF.operation)
        }
        async function hy(FF, LF, yF) {
          const VF = (0, EF.L)(FF),
            UF = dL.credentialWithLink(LF, yF || XF());
          return gF(UF._tenantId === (VF.tenantId || null), VF, "tenant-id-mismatch"), wy(VF, UF)
        }
        async function zy(FF, LF) {
          const yF = {
              identifier: LF,
              continueUri: kF() ? XF() : "http://localhost"
            },
            {
              signinMethods: VF
            } = await async function(FF, LF) {
              return mF(FF, "POST", "/v1/accounts:createAuthUri", cF(FF, LF))
            }((0, EF.L)(FF), yF);
          return VF || []
        }
        async function By(FF, LF) {
          const yF = (0, EF.L)(FF),
            VF = {
              requestType: "VERIFY_EMAIL",
              idToken: await FF.getIdToken()
            };
          LF && Xy(yF.auth, VF, LF);
          const {
            email: UF
          } = await async function(FF, LF) {
            return oL(FF, LF)
          }(yF.auth, VF);
          UF !== FF.email && await FF.reload()
        }
        async function oy(FF, LF, yF) {
          const VF = (0, EF.L)(FF),
            UF = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await FF.getIdToken(),
              newEmail: LF
            };
          yF && Xy(VF.auth, UF, yF);
          const {
            email: ZF
          } = await async function(FF, LF) {
            return oL(FF, LF)
          }(VF.auth, UF);
          ZF !== FF.email && await FF.reload()
        }
        async function sy(FF, LF) {
          let {
            displayName: yF,
            photoURL: VF
          } = LF;
          if (void 0 === yF && void 0 === VF) return;
          const UF = (0, EF.L)(FF),
            ZF = {
              idToken: await UF.getIdToken(),
              displayName: yF,
              photoUrl: VF,
              returnSecureToken: !0
            },
            pF = await xF(UF, async function(FF, LF) {
              return mF(FF, "POST", "/v1/accounts:update", LF)
            }(UF.auth, ZF));
          UF.displayName = pF.displayName || null, UF.photoURL = pF.photoUrl || null;
          const uF = UF.providerData.find((FF => {
            let {
              providerId: LF
            } = FF;
            return "password" === LF
          }));
          uF && (uF.displayName = UF.displayName, uF.photoURL = UF.photoURL), await UF._updateTokensIfNecessary(pF)
        }

        function Sy(FF, LF) {
          return Oy((0, EF.L)(FF), LF, null)
        }

        function ly(FF, LF) {
          return Oy((0, EF.L)(FF), null, LF)
        }
        async function Oy(FF, LF, yF) {
          const {
            auth: EF
          } = FF, VF = {
            idToken: await FF.getIdToken(),
            returnSecureToken: !0
          };
          LF && (VF.email = LF), yF && (VF.password = yF);
          const UF = await xF(FF, zL(EF, VF));
          await FF._updateTokensIfNecessary(UF, !0)
        }
        class jy {
          constructor(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = FF, this.providerId = LF, this.profile = yF
          }
        }
        class Yy extends jy {
          constructor(FF, LF, yF, EF) {
            super(FF, LF, yF), this.username = EF
          }
        }
        class xy extends jy {
          constructor(FF, LF) {
            super(FF, "facebook.com", LF)
          }
        }
        class Ty extends Yy {
          constructor(FF, LF) {
            super(FF, "github.com", LF, "string" === typeof(null === LF || void 0 === LF ? void 0 : LF.login) ? null === LF || void 0 === LF ? void 0 : LF.login : null)
          }
        }
        class iy extends jy {
          constructor(FF, LF) {
            super(FF, "google.com", LF)
          }
        }
        class dy extends Yy {
          constructor(FF, LF, yF) {
            super(FF, "twitter.com", LF, yF)
          }
        }

        function FE(FF) {
          const {
            user: LF,
            _tokenResponse: yF
          } = FF;
          return LF.isAnonymous && !yF ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(FF) {
            var LF, yF;
            if (!FF) return null;
            const {
              providerId: EF
            } = FF, VF = FF.rawUserInfo ? JSON.parse(FF.rawUserInfo) : {}, UF = FF.isNewUser || "identitytoolkit#SignupNewUserResponse" === FF.kind;
            if (!EF && (null === FF || void 0 === FF ? void 0 : FF.idToken)) {
              const EF = null === (yF = null === (LF = YF(FF.idToken)) || void 0 === LF ? void 0 : LF.firebase) || void 0 === yF ? void 0 : yF.sign_in_provider;
              if (EF) return new jy(UF, "anonymous" !== EF && "custom" !== EF ? EF : null)
            }
            if (!EF) return null;
            switch (EF) {
              case "facebook.com":
                return new xy(UF, VF);
              case "github.com":
                return new Ty(UF, VF);
              case "google.com":
                return new iy(UF, VF);
              case "twitter.com":
                return new dy(UF, VF, FF.screenName || null);
              case "custom":
              case "anonymous":
                return new jy(UF, null);
              default:
                return new jy(UF, EF, VF)
            }
          }(yF)
        }

        function LE(FF, LF) {
          return (0, EF.L)(FF).setPersistence(LF)
        }

        function yE(FF) {
          return nL(FF).initializeRecaptchaConfig()
        }

        function EE(FF, LF, yF, VF) {
          return (0, EF.L)(FF).onIdTokenChanged(LF, yF, VF)
        }

        function VE(FF, LF, yF) {
          return (0, EF.L)(FF).beforeAuthStateChanged(LF, yF)
        }

        function UE(FF, LF, yF, VF) {
          return (0, EF.L)(FF).onAuthStateChanged(LF, yF, VF)
        }

        function ZE(FF) {
          (0, EF.L)(FF).useDeviceLanguage()
        }

        function pE(FF, LF) {
          return (0, EF.L)(FF).updateCurrentUser(LF)
        }

        function uE(FF) {
          return (0, EF.L)(FF).signOut()
        }
        async function HE(FF) {
          return (0, EF.L)(FF).delete()
        }
        class NE {
          constructor(FF, LF, yF) {
            this.type = FF, this.credential = LF, this.auth = yF
          }
          static _fromIdtoken(FF, LF) {
            return new NE("enroll", FF, LF)
          }
          static _fromMfaPendingCredential(FF) {
            return new NE("signin", FF)
          }
          toJSON() {
            const FF = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [FF]: this.credential
              }
            }
          }
          static fromJSON(FF) {
            var LF, yF;
            if (null === FF || void 0 === FF ? void 0 : FF.multiFactorSession) {
              if (null === (LF = FF.multiFactorSession) || void 0 === LF ? void 0 : LF.pendingCredential) return NE._fromMfaPendingCredential(FF.multiFactorSession.pendingCredential);
              if (null === (yF = FF.multiFactorSession) || void 0 === yF ? void 0 : yF.idToken) return NE._fromIdtoken(FF.multiFactorSession.idToken)
            }
            return null
          }
        }
        class rE {
          constructor(FF, LF, yF) {
            this.session = FF, this.hints = LF, this.signInResolver = yF
          }
          static _fromError(FF, LF) {
            const yF = nL(FF),
              EF = LF.customData._serverResponse,
              VF = (EF.mfaInfo || []).map((FF => gy._fromServerResponse(yF, FF)));
            gF(EF.mfaPendingCredential, yF, "internal-error");
            const UF = NE._fromMfaPendingCredential(EF.mfaPendingCredential);
            return new rE(UF, VF, (async FF => {
              const VF = await FF._process(yF, UF);
              delete EF.mfaInfo, delete EF.mfaPendingCredential;
              const ZF = Object.assign(Object.assign({}, EF), {
                idToken: VF.idToken,
                refreshToken: VF.refreshToken
              });
              switch (LF.operationType) {
                case "signIn":
                  const FF = await Ny._fromIdTokenResponse(yF, LF.operationType, ZF);
                  return await yF._updateCurrentUser(FF.user), FF;
                case "reauthenticate":
                  return gF(LF.user, yF, "internal-error"), Ny._forOperation(LF.user, LF.operationType, ZF);
                default:
                  MF(yF, "internal-error")
              }
            }))
          }
          async resolveSignIn(FF) {
            const LF = FF;
            return this.signInResolver(LF)
          }
        }

        function AE(FF, LF) {
          var yF;
          const VF = (0, EF.L)(FF),
            UF = LF;
          return gF(LF.customData.operationType, VF, "argument-error"), gF(null === (yF = UF.customData._serverResponse) || void 0 === yF ? void 0 : yF.mfaPendingCredential, VF, "argument-error"), rE._fromError(VF, UF)
        }
        class CE {
          constructor(FF) {
            this.user = FF, this.enrolledFactors = [], FF._onReload((LF => {
              LF.mfaInfo && (this.enrolledFactors = LF.mfaInfo.map((LF => gy._fromServerResponse(FF.auth, LF))))
            }))
          }
          static _fromUser(FF) {
            return new CE(FF)
          }
          async getSession() {
            return NE._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(FF, LF) {
            const yF = FF,
              EF = await this.getSession(),
              VF = await xF(this.user, yF._process(this.user.auth, EF, LF));
            return await this.user._updateTokensIfNecessary(VF), this.user.reload()
          }
          async unenroll(FF) {
            const LF = "string" === typeof FF ? FF : FF.uid,
              yF = await this.user.getIdToken();
            try {
              const FF = await xF(this.user, (EF = this.user.auth, VF = {
                idToken: yF,
                mfaEnrollmentId: LF
              }, mF(EF, "POST", "/v2/accounts/mfaEnrollment:withdraw", cF(EF, VF))));
              this.enrolledFactors = this.enrolledFactors.filter((FF => {
                let {
                  uid: yF
                } = FF;
                return yF !== LF
              })), await this.user._updateTokensIfNecessary(FF), await this.user.reload()
            } catch (UF) {
              throw UF
            }
            var EF, VF
          }
        }
        const JE = new WeakMap;

        function GE(FF) {
          const LF = (0, EF.L)(FF);
          return JE.has(LF) || JE.set(LF, CE._fromUser(LF)), JE.get(LF)
        }
        const eE = "__sak";
        class bE {
          constructor(FF, LF) {
            this.storageRetriever = FF, this.type = LF
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(eE, "1"), this.storage.removeItem(eE), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (FF) {
              return Promise.resolve(!1)
            }
          }
          _set(FF, LF) {
            return this.storage.setItem(FF, JSON.stringify(LF)), Promise.resolve()
          }
          _get(FF) {
            const LF = this.storage.getItem(FF);
            return Promise.resolve(LF ? JSON.parse(LF) : null)
          }
          _remove(FF) {
            return this.storage.removeItem(FF), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class vE extends bE {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (FF, LF) => this.onStorageEvent(FF, LF), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const FF = (0, EF.O)();
              return AL(FF) || vL(FF)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (FF) {
                return !1
              }
            }(), this.fallbackToPolling = QL(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(FF) {
            for (const LF of Object.keys(this.listeners)) {
              const yF = this.storage.getItem(LF),
                EF = this.localCache[LF];
              yF !== EF && FF(LF, EF, yF)
            }
          }
          onStorageEvent(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!FF.key) return void this.forAllChangedKeys(((FF, LF, yF) => {
              this.notifyListeners(FF, yF)
            }));
            const yF = FF.key;
            if (LF ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const EF = this.storage.getItem(yF);
              if (FF.newValue !== EF) null !== FF.newValue ? this.storage.setItem(yF, FF.newValue) : this.storage.removeItem(yF);
              else if (this.localCache[yF] === FF.newValue && !LF) return
            }
            const VF = () => {
                const FF = this.storage.getItem(yF);
                (LF || this.localCache[yF] !== FF) && this.notifyListeners(yF, FF)
              },
              UF = this.storage.getItem(yF);
            (0, EF.Y)() && 10 === document.documentMode && UF !== FF.newValue && FF.newValue !== FF.oldValue ? setTimeout(VF, 10) : VF()
          }
          notifyListeners(FF, LF) {
            this.localCache[FF] = LF;
            const yF = this.listeners[FF];
            if (yF)
              for (const EF of Array.from(yF)) EF(LF ? JSON.parse(LF) : LF)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((FF, LF, yF) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: FF,
                  oldValue: LF,
                  newValue: yF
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
          _addListener(FF, LF) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[FF] || (this.listeners[FF] = new Set, this.localCache[FF] = this.storage.getItem(FF)), this.listeners[FF].add(LF)
          }
          _removeListener(FF, LF) {
            this.listeners[FF] && (this.listeners[FF].delete(LF), 0 === this.listeners[FF].size && delete this.listeners[FF]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(FF, LF) {
            await super._set(FF, LF), this.localCache[FF] = JSON.stringify(LF)
          }
          async _get(FF) {
            const LF = await super._get(FF);
            return this.localCache[FF] = JSON.stringify(LF), LF
          }
          async _remove(FF) {
            await super._remove(FF), delete this.localCache[FF]
          }
        }
        vE.type = "LOCAL";
        const QE = vE;
        class ME extends bE {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(FF, LF) {}
          _removeListener(FF, LF) {}
        }
        ME.type = "SESSION";
        const wE = ME;
        class aE {
          constructor(FF) {
            this.eventTarget = FF, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(FF) {
            const LF = this.receivers.find((LF => LF.isListeningto(FF)));
            if (LF) return LF;
            const yF = new aE(FF);
            return this.receivers.push(yF), yF
          }
          isListeningto(FF) {
            return this.eventTarget === FF
          }
          async handleEvent(FF) {
            const LF = FF,
              {
                eventId: yF,
                eventType: EF,
                data: VF
              } = LF.data,
              UF = this.handlersMap[EF];
            if (!(null === UF || void 0 === UF ? void 0 : UF.size)) return;
            LF.ports[0].postMessage({
              status: "ack",
              eventId: yF,
              eventType: EF
            });
            const ZF = Array.from(UF).map((async FF => FF(LF.origin, VF))),
              pF = await
            function(FF) {
              return Promise.all(FF.map((async FF => {
                try {
                  return {
                    fulfilled: !0,
                    value: await FF
                  }
                } catch (LF) {
                  return {
                    fulfilled: !1,
                    reason: LF
                  }
                }
              })))
            }(ZF);
            LF.ports[0].postMessage({
              status: "done",
              eventId: yF,
              eventType: EF,
              response: pF
            })
          }
          _subscribe(FF, LF) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[FF] || (this.handlersMap[FF] = new Set), this.handlersMap[FF].add(LF)
          }
          _unsubscribe(FF, LF) {
            this.handlersMap[FF] && LF && this.handlersMap[FF].delete(LF), LF && 0 !== this.handlersMap[FF].size || delete this.handlersMap[FF], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function RE() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            yF = "";
          for (let EF = 0; EF < LF; EF++) yF += Math.floor(10 * Math.random());
          return FF + yF
        }
        aE.receivers = [];
        class qE {
          constructor(FF) {
            this.target = FF, this.handlers = new Set
          }
          removeMessageHandler(FF) {
            FF.messageChannel && (FF.messageChannel.port1.removeEventListener("message", FF.rA), FF.messageChannel.port1.close()), this.handlers.delete(FF)
          }
          async _send(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const EF = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!EF) throw new Error("connection_unavailable");
            let VF, UF;
            return new Promise(((ZF, pF) => {
              const uF = RE("", 20);
              EF.port1.start();
              const HF = setTimeout((() => {
                pF(new Error("unsupported_event"))
              }), yF);
              UF = {
                messageChannel: EF,
                rA(FF) {
                  const LF = FF;
                  if (LF.data.eventId === uF) switch (LF.data.status) {
                    case "ack":
                      clearTimeout(HF), VF = setTimeout((() => {
                        pF(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(VF), ZF(LF.data.response);
                      break;
                    default:
                      clearTimeout(HF), clearTimeout(VF), pF(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(UF), EF.port1.addEventListener("message", UF.rA), this.target.postMessage({
                eventType: FF,
                eventId: uF,
                data: LF
              }, [EF.port2])
            })).finally((() => {
              UF && this.removeMessageHandler(UF)
            }))
          }
        }

        function gE() {
          return window
        }

        function fE() {
          return "undefined" !== typeof gE().WorkerGlobalScope && "function" === typeof gE().importScripts
        }
        const tE = "firebaseLocalStorageDb",
          XE = "firebaseLocalStorage",
          kE = "fbase_key";
        class PE {
          constructor(FF) {
            this.request = FF
          }
          toPromise() {
            return new Promise(((FF, LF) => {
              this.request.addEventListener("success", (() => {
                FF(this.request.result)
              })), this.request.addEventListener("error", (() => {
                LF(this.request.error)
              }))
            }))
          }
        }

        function nE(FF, LF) {
          return FF.transaction([XE], LF ? "readwrite" : "readonly").objectStore(XE)
        }

        function IE() {
          const FF = indexedDB.open(tE, 1);
          return new Promise(((LF, yF) => {
            FF.addEventListener("error", (() => {
              yF(FF.error)
            })), FF.addEventListener("upgradeneeded", (() => {
              const LF = FF.result;
              try {
                LF.createObjectStore(XE, {
                  keyPath: kE
                })
              } catch (EF) {
                yF(EF)
              }
            })), FF.addEventListener("success", (async () => {
              const yF = FF.result;
              yF.objectStoreNames.contains(XE) ? LF(yF) : (yF.close(), await
                function() {
                  const FF = indexedDB.deleteDatabase(tE);
                  return new PE(FF).toPromise()
                }(), LF(await IE()))
            }))
          }))
        }
        async function DE(FF, LF, yF) {
          const EF = nE(FF, !0).put({
            [kE]: LF,
            value: yF
          });
          return new PE(EF).toPromise()
        }

        function WE(FF, LF) {
          const yF = nE(FF, !0).delete(LF);
          return new PE(yF).toPromise()
        }
        class KE {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await IE()), this.db
          }
          async _withRetries(FF) {
            let LF = 0;
            for (;;) try {
              const LF = await this._openDb();
              return await FF(LF)
            } catch (yF) {
              if (LF++ > 3) throw yF;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return fE() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = aE._getInstance(fE() ? self : null), this.receiver._subscribe("keyChanged", (async (FF, LF) => ({
              keyProcessed: (await this._poll()).includes(LF.key)
            }))), this.receiver._subscribe("ping", (async (FF, LF) => ["keyChanged"]))
          }
          async initializeSender() {
            var FF, LF;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (FF) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new qE(this.activeServiceWorker);
            const yF = await this.sender._send("ping", {}, 800);
            yF && (null === (FF = yF[0]) || void 0 === FF ? void 0 : FF.fulfilled) && (null === (LF = yF[0]) || void 0 === LF ? void 0 : LF.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(FF) {
            if (this.sender && this.activeServiceWorker && function() {
                var FF;
                return (null === (FF = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === FF ? void 0 : FF.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: FF
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (LF) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const FF = await IE();
              return await DE(FF, eE, "1"), await WE(FF, eE), !0
            } catch (FF) {}
            return !1
          }
          async _withPendingWrite(FF) {
            this.pendingWrites++;
            try {
              await FF()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(FF, LF) {
            return this._withPendingWrite((async () => (await this._withRetries((yF => DE(yF, FF, LF))), this.localCache[FF] = LF, this.notifyServiceWorker(FF))))
          }
          async _get(FF) {
            const LF = await this._withRetries((LF => async function(FF, LF) {
              const yF = nE(FF, !1).get(LF),
                EF = await new PE(yF).toPromise();
              return void 0 === EF ? null : EF.value
            }(LF, FF)));
            return this.localCache[FF] = LF, LF
          }
          async _remove(FF) {
            return this._withPendingWrite((async () => (await this._withRetries((LF => WE(LF, FF))), delete this.localCache[FF], this.notifyServiceWorker(FF))))
          }
          async _poll() {
            const FF = await this._withRetries((FF => {
              const LF = nE(FF, !1).getAll();
              return new PE(LF).toPromise()
            }));
            if (!FF) return [];
            if (0 !== this.pendingWrites) return [];
            const LF = [],
              yF = new Set;
            for (const {
                fbase_key: EF,
                value: VF
              }
              of FF) yF.add(EF), JSON.stringify(this.localCache[EF]) !== JSON.stringify(VF) && (this.notifyListeners(EF, VF), LF.push(EF));
            for (const EF of Object.keys(this.localCache)) this.localCache[EF] && !yF.has(EF) && (this.notifyListeners(EF, null), LF.push(EF));
            return LF
          }
          notifyListeners(FF, LF) {
            this.localCache[FF] = LF;
            const yF = this.listeners[FF];
            if (yF)
              for (const EF of Array.from(yF)) EF(LF)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(FF, LF) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[FF] || (this.listeners[FF] = new Set, this._get(FF)), this.listeners[FF].add(LF)
          }
          _removeListener(FF, LF) {
            this.listeners[FF] && (this.listeners[FF].delete(LF), 0 === this.listeners[FF].size && delete this.listeners[FF]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        KE.type = "LOCAL";
        const cE = KE;
        const mE = 1e12;
        class hE {
          constructor(FF) {
            this.auth = FF, this.counter = mE, this._widgets = new Map
          }
          render(FF, LF) {
            const yF = this.counter;
            return this._widgets.set(yF, new zE(FF, this.auth.name, LF || {})), this.counter++, yF
          }
          reset(FF) {
            var LF;
            const yF = FF || mE;
            null === (LF = this._widgets.get(yF)) || void 0 === LF || LF.delete(), this._widgets.delete(yF)
          }
          getResponse(FF) {
            var LF;
            const yF = FF || mE;
            return (null === (LF = this._widgets.get(yF)) || void 0 === LF ? void 0 : LF.getResponse()) || ""
          }
          async execute(FF) {
            var LF;
            const yF = FF || mE;
            return null === (LF = this._widgets.get(yF)) || void 0 === LF || LF.execute(), ""
          }
        }
        class zE {
          constructor(FF, LF, yF) {
            this.params = yF, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const EF = "string" === typeof FF ? document.getElementById(FF) : FF;
            gF(EF, "argument-error", {
              appName: LF
            }), this.container = EF, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(FF) {
                const LF = [],
                  yF = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let EF = 0; EF < FF; EF++) LF.push(yF.charAt(Math.floor(Math.random() * yF.length)));
                return LF.join("")
              }(50);
              const {
                callback: FF,
                "expired-callback": LF
              } = this.params;
              if (FF) try {
                FF(this.responseToken)
              } catch (yF) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, LF) try {
                  LF()
                } catch (yF) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const BE = fL("rcb"),
          oE = new nF(3e4, 6e4);
        class sE {
          constructor() {
            var FF;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (FF = gE().grecaptcha) || void 0 === FF ? void 0 : FF.render)
          }
          load(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return gF(function(FF) {
              return FF.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(FF)
            }(LF), FF, "argument-error"), this.shouldResolveImmediately(LF) && aL(gE().grecaptcha) ? Promise.resolve(gE().grecaptcha) : new Promise(((yF, VF) => {
              const UF = gE().setTimeout((() => {
                VF(wF(FF, "network-request-failed"))
              }), oE.get());
              gE()[BE] = () => {
                gE().clearTimeout(UF), delete gE()[BE];
                const EF = gE().grecaptcha;
                if (!EF || !aL(EF)) return void VF(wF(FF, "internal-error"));
                const ZF = EF.render;
                EF.render = (FF, LF) => {
                  const yF = ZF(FF, LF);
                  return this.counter++, yF
                }, this.hostLanguage = LF, yF(EF)
              };
              gL(`https://www.google.com/recaptcha/api.js??${(0,EF.ob)({onload:BE,render:"explicit",hl:LF})}`).catch((() => {
                clearTimeout(UF), VF(wF(FF, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(FF) {
            var LF;
            return !!(null === (LF = gE().grecaptcha) || void 0 === LF ? void 0 : LF.render) && (FF === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class SE {
          async load(FF) {
            return new hE(FF)
          }
          clearedOneInstance() {}
        }
        const lE = "recaptcha",
          OE = {
            theme: "light",
            type: "image"
          };
        class jE {
          constructor(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, OE),
              yF = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = LF, this.type = lE, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = nL(yF), this.isInvisible = "invisible" === this.parameters.size, gF("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const EF = "string" === typeof FF ? document.getElementById(FF) : FF;
            gF(EF, this.auth, "argument-error"), this.container = EF, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new SE : new sE, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const FF = await this.render(),
              LF = this.getAssertedRecaptcha(),
              yF = LF.getResponse(FF);
            return yF || new Promise((yF => {
              const EF = FF => {
                FF && (this.tokenChangeListeners.delete(EF), yF(FF))
              };
              this.tokenChangeListeners.add(EF), this.isInvisible && LF.execute(FF)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (FF) {
              return Promise.reject(FF)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((FF => {
              throw this.renderPromise = null, FF
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((FF => {
              this.container.removeChild(FF)
            }))
          }
          validateStartingState() {
            gF(!this.parameters.sitekey, this.auth, "argument-error"), gF(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), gF("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(FF) {
            return LF => {
              if (this.tokenChangeListeners.forEach((FF => FF(LF))), "function" === typeof FF) FF(LF);
              else if ("string" === typeof FF) {
                const yF = gE()[FF];
                "function" === typeof yF && yF(LF)
              }
            }
          }
          assertNotDestroyed() {
            gF(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let FF = this.container;
              if (!this.isInvisible) {
                const LF = document.createElement("div");
                FF.appendChild(LF), FF = LF
              }
              this.widgetId = this.getAssertedRecaptcha().render(FF, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            gF(kF() && !fE(), this.auth, "internal-error"), await
            function() {
              let FF = null;
              return new Promise((LF => {
                "complete" !== document.readyState ? (FF = () => LF(), window.addEventListener("load", FF)) : LF()
              })).catch((LF => {
                throw FF && window.removeEventListener("load", FF), LF
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const FF = await async function(FF) {
              return (await mF(FF, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            gF(FF, this.auth, "internal-error"), this.parameters.sitekey = FF
          }
          getAssertedRecaptcha() {
            return gF(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class YE {
          constructor(FF, LF) {
            this.verificationId = FF, this.onConfirmation = LF
          }
          confirm(FF) {
            const LF = xL._fromVerification(this.verificationId, FF);
            return this.onConfirmation(LF)
          }
        }
        async function xE(FF, LF, yF) {
          const VF = nL(FF),
            UF = await dE(VF, LF, (0, EF.L)(yF));
          return new YE(UF, (FF => wy(VF, FF)))
        }
        async function TE(FF, LF, yF) {
          const VF = (0, EF.L)(FF);
          await vy(!1, VF, "phone");
          const UF = await dE(VF.auth, LF, (0, EF.L)(yF));
          return new YE(UF, (FF => ay(VF, FF)))
        }
        async function iE(FF, LF, yF) {
          const VF = (0, EF.L)(FF),
            UF = await dE(VF.auth, LF, (0, EF.L)(yF));
          return new YE(UF, (FF => Ry(VF, FF)))
        }
        async function dE(FF, LF, yF) {
          var EF;
          const VF = await yF.verify();
          try {
            let UF;
            if (gF("string" === typeof VF, FF, "argument-error"), gF(yF.type === lE, FF, "argument-error"), UF = "string" === typeof LF ? {
                phoneNumber: LF
              } : LF, "session" in UF) {
              const LF = UF.session;
              if ("phoneNumber" in UF) {
                gF("enroll" === LF.type, FF, "internal-error");
                const yF = await
                function(FF, LF) {
                  return mF(FF, "POST", "/v2/accounts/mfaEnrollment:start", cF(FF, LF))
                }(FF, {
                  idToken: LF.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: UF.phoneNumber,
                    recaptchaToken: VF
                  }
                });
                return yF.phoneSessionInfo.sessionInfo
              } {
                gF("signin" === LF.type, FF, "internal-error");
                const yF = (null === (EF = UF.multiFactorHint) || void 0 === EF ? void 0 : EF.uid) || UF.multiFactorUid;
                gF(yF, FF, "missing-multi-factor-info");
                const ZF = await
                function(FF, LF) {
                  return mF(FF, "POST", "/v2/accounts/mfaSignIn:start", cF(FF, LF))
                }(FF, {
                  mfaPendingCredential: LF.credential,
                  mfaEnrollmentId: yF,
                  phoneSignInInfo: {
                    recaptchaToken: VF
                  }
                });
                return ZF.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: LF
              } = await async function(FF, LF) {
                return mF(FF, "POST", "/v1/accounts:sendVerificationCode", cF(FF, LF))
              }(FF, {
                phoneNumber: UF.phoneNumber,
                recaptchaToken: VF
              });
              return LF
            }
          } finally {
            yF._reset()
          }
        }
        async function FV(FF, LF) {
          await by((0, EF.L)(FF), LF)
        }
        class LV {
          constructor(FF) {
            this.providerId = LV.PROVIDER_ID, this.auth = nL(FF)
          }
          verifyPhoneNumber(FF, LF) {
            return dE(this.auth, FF, (0, EF.L)(LF))
          }
          static credential(FF, LF) {
            return xL._fromVerification(FF, LF)
          }
          static credentialFromResult(FF) {
            const LF = FF;
            return LV.credentialFromTaggedObject(LF)
          }
          static credentialFromError(FF) {
            return LV.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: LF
            } = FF;
            if (!LF) return null;
            const {
              phoneNumber: yF,
              temporaryProof: EF
            } = LF;
            return yF && EF ? xL._fromTokenResponse(yF, EF) : null
          }
        }

        function yV(FF, LF) {
          return LF ? UL(LF) : (gF(FF._popupRedirectResolver, FF, "argument-error"), FF._popupRedirectResolver)
        }
        LV.PROVIDER_ID = "phone", LV.PHONE_SIGN_IN_METHOD = "phone";
        class EV extends mL {
          constructor(FF) {
            super("custom", "custom"), this.params = FF
          }
          _getIdTokenResponse(FF) {
            return OL(FF, this._buildIdpRequest())
          }
          _linkToIdToken(FF, LF) {
            return OL(FF, this._buildIdpRequest(LF))
          }
          _getReauthenticationResolver(FF) {
            return OL(FF, this._buildIdpRequest())
          }
          _buildIdpRequest(FF) {
            const LF = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return FF && (LF.idToken = FF), LF
          }
        }

        function VV(FF) {
          return My(FF.auth, new EV(FF), FF.bypassAuthState)
        }

        function UV(FF) {
          const {
            auth: LF,
            user: yF
          } = FF;
          return gF(yF, LF, "internal-error"), Qy(yF, new EV(FF), FF.bypassAuthState)
        }
        async function ZV(FF) {
          const {
            auth: LF,
            user: yF
          } = FF;
          return gF(yF, LF, "internal-error"), by(yF, new EV(FF), FF.bypassAuthState)
        }
        class pV {
          constructor(FF, LF, yF, EF) {
            let VF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = FF, this.resolver = yF, this.user = EF, this.bypassAuthState = VF, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(LF) ? LF : [LF]
          }
          execute() {
            return new Promise((async (FF, LF) => {
              this.pendingPromise = {
                resolve: FF,
                reject: LF
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (yF) {
                this.reject(yF)
              }
            }))
          }
          async onAuthEvent(FF) {
            const {
              urlResponse: LF,
              sessionId: yF,
              postBody: EF,
              tenantId: VF,
              error: UF,
              type: ZF
            } = FF;
            if (UF) return void this.reject(UF);
            const pF = {
              auth: this.auth,
              requestUri: LF,
              sessionId: yF,
              tenantId: VF || void 0,
              postBody: EF || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(ZF)(pF))
            } catch (uF) {
              this.reject(uF)
            }
          }
          onError(FF) {
            this.reject(FF)
          }
          getIdpTask(FF) {
            switch (FF) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return VV;
              case "linkViaPopup":
              case "linkViaRedirect":
                return ZV;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return UV;
              default:
                MF(this.auth, "internal-error")
            }
          }
          resolve(FF) {
            tF(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(FF), this.unregisterAndCleanUp()
          }
          reject(FF) {
            tF(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(FF), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const uV = new nF(2e3, 1e4);
        async function HV(FF, LF, yF) {
          const EF = nL(FF);
          RF(FF, LF, Fy);
          const VF = yV(EF, yF);
          return new AV(EF, "signInViaPopup", LF, VF).executeNotNull()
        }
        async function NV(FF, LF, yF) {
          const VF = (0, EF.L)(FF);
          RF(VF.auth, LF, Fy);
          const UF = yV(VF.auth, yF);
          return new AV(VF.auth, "reauthViaPopup", LF, UF, VF).executeNotNull()
        }
        async function rV(FF, LF, yF) {
          const VF = (0, EF.L)(FF);
          RF(VF.auth, LF, Fy);
          const UF = yV(VF.auth, yF);
          return new AV(VF.auth, "linkViaPopup", LF, UF, VF).executeNotNull()
        }
        class AV extends pV {
          constructor(FF, LF, yF, EF, VF) {
            super(FF, LF, EF, VF), this.provider = yF, this.authWindow = null, this.pollId = null, AV.currentPopupAction && AV.currentPopupAction.cancel(), AV.currentPopupAction = this
          }
          async executeNotNull() {
            const FF = await this.execute();
            return gF(FF, this.auth, "internal-error"), FF
          }
          async onExecution() {
            tF(1 === this.filter.length, "Popup operations only handle one event");
            const FF = RE();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], FF), this.authWindow.associatedEvent = FF, this.resolver._originValidation(this.auth).catch((FF => {
              this.reject(FF)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (FF => {
              FF || this.reject(wF(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var FF;
            return (null === (FF = this.authWindow) || void 0 === FF ? void 0 : FF.associatedEvent) || null
          }
          cancel() {
            this.reject(wF(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, AV.currentPopupAction = null
          }
          pollUserCancellation() {
            const FF = () => {
              var LF, yF;
              (null === (yF = null === (LF = this.authWindow) || void 0 === LF ? void 0 : LF.window) || void 0 === yF ? void 0 : yF.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(wF(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(FF, uV.get())
            };
            FF()
          }
        }
        AV.currentPopupAction = null;
        const CV = "pendingRedirect",
          JV = new Map;
        class GV extends pV {
          constructor(FF, LF) {
            super(FF, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], LF, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let FF = JV.get(this.auth._key());
            if (!FF) {
              try {
                const LF = await async function(FF, LF) {
                  const yF = QV(LF),
                    EF = vV(FF);
                  if (!await EF._isAvailable()) return !1;
                  const VF = "true" === await EF._get(yF);
                  return await EF._remove(yF), VF
                }(this.resolver, this.auth) ? await super.execute() : null;
                FF = () => Promise.resolve(LF)
              } catch (LF) {
                FF = () => Promise.reject(LF)
              }
              JV.set(this.auth._key(), FF)
            }
            return this.bypassAuthState || JV.set(this.auth._key(), (() => Promise.resolve(null))), FF()
          }
          async onAuthEvent(FF) {
            if ("signInViaRedirect" === FF.type) return super.onAuthEvent(FF);
            if ("unknown" !== FF.type) {
              if (FF.eventId) {
                const LF = await this.auth._redirectUserForId(FF.eventId);
                if (LF) return this.user = LF, super.onAuthEvent(FF);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function eV(FF, LF) {
          return vV(FF)._set(QV(LF), "true")
        }

        function bV(FF, LF) {
          JV.set(FF._key(), LF)
        }

        function vV(FF) {
          return UL(FF._redirectPersistence)
        }

        function QV(FF) {
          return uL(CV, FF.config.apiKey, FF.name)
        }

        function MV(FF, LF, yF) {
          return async function(FF, LF, yF) {
            const EF = nL(FF);
            RF(FF, LF, Fy), await EF._initializationPromise;
            const VF = yV(EF, yF);
            return await eV(VF, EF), VF._openRedirect(EF, LF, "signInViaRedirect")
          }(FF, LF, yF)
        }

        function wV(FF, LF, yF) {
          return async function(FF, LF, yF) {
            const VF = (0, EF.L)(FF);
            RF(VF.auth, LF, Fy), await VF.auth._initializationPromise;
            const UF = yV(VF.auth, yF);
            await eV(UF, VF.auth);
            const ZF = await gV(VF);
            return UF._openRedirect(VF.auth, LF, "reauthViaRedirect", ZF)
          }(FF, LF, yF)
        }

        function aV(FF, LF, yF) {
          return async function(FF, LF, yF) {
            const VF = (0, EF.L)(FF);
            RF(VF.auth, LF, Fy), await VF.auth._initializationPromise;
            const UF = yV(VF.auth, yF);
            await vy(!1, VF, LF.providerId), await eV(UF, VF.auth);
            const ZF = await gV(VF);
            return UF._openRedirect(VF.auth, LF, "linkViaRedirect", ZF)
          }(FF, LF, yF)
        }
        async function RV(FF, LF) {
          return await nL(FF)._initializationPromise, qV(FF, LF, !1)
        }
        async function qV(FF, LF) {
          let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const EF = nL(FF),
            VF = yV(EF, LF),
            UF = new GV(EF, VF, yF),
            ZF = await UF.execute();
          return ZF && !yF && (delete ZF.user._redirectEventId, await EF._persistUserIfCurrent(ZF.user), await EF._setRedirectUser(null, LF)), ZF
        }
        async function gV(FF) {
          const LF = RE(`${FF.uid}:::`);
          return FF._redirectEventId = LF, await FF.auth._setRedirectUser(FF), await FF.auth._persistUserIfCurrent(FF), LF
        }
        class fV {
          constructor(FF) {
            this.auth = FF, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(FF) {
            this.consumers.add(FF), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, FF) && (this.sendToConsumer(this.queuedRedirectEvent, FF), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(FF) {
            this.consumers.delete(FF)
          }
          onEvent(FF) {
            if (this.hasEventBeenHandled(FF)) return !1;
            let LF = !1;
            return this.consumers.forEach((yF => {
              this.isEventForConsumer(FF, yF) && (LF = !0, this.sendToConsumer(FF, yF), this.saveEventToCache(FF))
            })), this.hasHandledPotentialRedirect || ! function(FF) {
              switch (FF.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return XV(FF);
                default:
                  return !1
              }
            }(FF) || (this.hasHandledPotentialRedirect = !0, LF || (this.queuedRedirectEvent = FF, LF = !0)), LF
          }
          sendToConsumer(FF, LF) {
            var yF;
            if (FF.error && !XV(FF)) {
              const EF = (null === (yF = FF.error.code) || void 0 === yF ? void 0 : yF.split("auth/")[1]) || "internal-error";
              LF.onError(wF(this.auth, EF))
            } else LF.onAuthEvent(FF)
          }
          isEventForConsumer(FF, LF) {
            const yF = null === LF.eventId || !!FF.eventId && FF.eventId === LF.eventId;
            return LF.filter.includes(FF.type) && yF
          }
          hasEventBeenHandled(FF) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(tV(FF))
          }
          saveEventToCache(FF) {
            this.cachedEventUids.add(tV(FF)), this.lastProcessedEventTime = Date.now()
          }
        }

        function tV(FF) {
          return [FF.type, FF.eventId, FF.sessionId, FF.tenantId].filter((FF => FF)).join("-")
        }

        function XV(FF) {
          let {
            type: LF,
            error: yF
          } = FF;
          return "unknown" === LF && "auth/no-auth-event" === (null === yF || void 0 === yF ? void 0 : yF.code)
        }
        const kV = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          PV = /^https?/;
        async function nV(FF) {
          if (FF.config.emulator) return;
          const {
            authorizedDomains: LF
          } = await async function(FF) {
            return mF(FF, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(FF);
          for (const EF of LF) try {
            if (IV(EF)) return
          } catch (yF) {}
          MF(FF, "unauthorized-domain")
        }

        function IV(FF) {
          const LF = XF(),
            {
              protocol: yF,
              hostname: EF
            } = new URL(LF);
          if (FF.startsWith("chrome-extension://")) {
            const VF = new URL(FF);
            return "" === VF.hostname && "" === EF ? "chrome-extension:" === yF && FF.replace("chrome-extension://", "") === LF.replace("chrome-extension://", "") : "chrome-extension:" === yF && VF.hostname === EF
          }
          if (!PV.test(yF)) return !1;
          if (kV.test(FF)) return EF === FF;
          const VF = FF.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + VF + "|" + VF + ")$", "i").test(EF)
        }
        const DV = new nF(3e4, 6e4);

        function WV() {
          const FF = gE().___jsl;
          if (null === FF || void 0 === FF ? void 0 : FF.H)
            for (const LF of Object.keys(FF.H))
              if (FF.H[LF].r = FF.H[LF].r || [], FF.H[LF].L = FF.H[LF].L || [], FF.H[LF].r = [...FF.H[LF].L], FF.CP)
                for (let yF = 0; yF < FF.CP.length; yF++) FF.CP[yF] = null
        }
        let KV = null;

        function cV(FF) {
          return KV = KV || function(FF) {
            return new Promise(((LF, yF) => {
              var EF, VF, UF;

              function ZF() {
                WV(), gapi.load("gapi.iframes", {
                  callback: () => {
                    LF(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    WV(), yF(wF(FF, "network-request-failed"))
                  },
                  timeout: DV.get()
                })
              }
              if (null === (VF = null === (EF = gE().gapi) || void 0 === EF ? void 0 : EF.iframes) || void 0 === VF ? void 0 : VF.Iframe) LF(gapi.iframes.getContext());
              else {
                if (!(null === (UF = gE().gapi) || void 0 === UF ? void 0 : UF.load)) {
                  const LF = fL("iframefcb");
                  return gE()[LF] = () => {
                    gapi.load ? ZF() : yF(wF(FF, "network-request-failed"))
                  }, gL(`https://apis.google.com/js/api.js?onload=${LF}`).catch((FF => yF(FF)))
                }
                ZF()
              }
            })).catch((FF => {
              throw KV = null, FF
            }))
          }(FF), KV
        }
        const mV = new nF(5e3, 15e3),
          hV = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          zV = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function BV(FF) {
          const LF = FF.config;
          gF(LF.authDomain, FF, "auth-domain-config-required");
          const yF = LF.emulator ? IF(LF, "emulator/auth/iframe") : `https://${FF.config.authDomain}/__/auth/iframe`,
            UF = {
              apiKey: LF.apiKey,
              appName: FF.name,
              v: VF.h
            },
            ZF = zV.get(FF.config.apiHost);
          ZF && (UF.eid = ZF);
          const pF = FF._getFrameworks();
          return pF.length && (UF.fw = pF.join(",")), `${yF}?${(0,EF.ob)(UF).slice(1)}`
        }
        const oV = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class sV {
          constructor(FF) {
            this.window = FF, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (FF) {}
          }
        }

        function SV(FF, LF, yF) {
          let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            UF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const ZF = Math.max((window.screen.availHeight - UF) / 2, 0).toString(),
            pF = Math.max((window.screen.availWidth - VF) / 2, 0).toString();
          let uF = "";
          const HF = Object.assign(Object.assign({}, oV), {
              width: VF.toString(),
              height: UF.toString(),
              top: ZF,
              left: pF
            }),
            NF = (0, EF.O)().toLowerCase();
          yF && (uF = CL(NF) ? "_blank" : yF), rL(NF) && (LF = LF || "http://localhost", HF.scrollbars = "yes");
          const rF = Object.entries(HF).reduce(((FF, LF) => {
            let [yF, EF] = LF;
            return `${FF}${yF}=${EF},`
          }), "");
          if (function() {
              var FF;
              return vL(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, EF.O)()) && !!(null === (FF = window.navigator) || void 0 === FF ? void 0 : FF.standalone)
            }(NF) && "_self" !== uF) return function(FF, LF) {
            const yF = document.createElement("a");
            yF.href = FF, yF.target = LF;
            const EF = document.createEvent("MouseEvent");
            EF.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), yF.dispatchEvent(EF)
          }(LF || "", uF), new sV(null);
          const AF = window.open(LF || "", uF, rF);
          gF(AF, FF, "popup-blocked");
          try {
            AF.focus()
          } catch (CF) {}
          return new sV(AF)
        }
        const lV = "__/auth/handler",
          OV = "emulator/auth/handler",
          jV = encodeURIComponent("fac");
        async function YV(FF, LF, yF, UF, ZF, pF) {
            gF(FF.config.authDomain, FF, "auth-domain-config-required"), gF(FF.config.apiKey, FF, "invalid-api-key");
            const uF = {
              apiKey: FF.config.apiKey,
              appName: FF.name,
              authType: yF,
              redirectUrl: UF,
              v: VF.h,
              eventId: ZF
            };
            if (LF instanceof Fy) {
              LF.setDefaultLanguage(FF.languageCode), uF.providerId = LF.providerId || "", (0, EF.U)(LF.getCustomParameters()) || (uF.customParameters = JSON.stringify(LF.getCustomParameters()));
              for (const [FF, LF] of Object.entries(pF || {})) uF[FF] = LF
            }
            if (LF instanceof Ly) {
              const FF = LF.getScopes().filter((FF => "" !== FF));
              FF.length > 0 && (uF.scopes = FF.join(","))
            }
            FF.tenantId && (uF.tid = FF.tenantId);
            const HF = uF;
            for (const EF of Object.keys(HF)) void 0 === HF[EF] && delete HF[EF];
            const NF = await FF._getAppCheckToken(),
              rF = NF ? `#${jV}=${encodeURIComponent(NF)}` : "";
            return `${function(FF){let{config:LF}=FF;if(!LF.emulator)return`
            https: //${LF.authDomain}/${lV}`;return IF(LF,OV)}(FF)}?${(0,EF.ob)(HF).slice(1)}${rF}`}const xV="webStorageSupport";const TV=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=wE,this._completeRedirectFn=qV,this._overrideRedirectResult=bV}async _openPopup(FF,LF,yF,EF){var VF;tF(null===(VF=this.eventManagers[FF._key()])||void 0===VF?void 0:VF.manager,"_initialize() not called before _openPopup()");return SV(FF,await YV(FF,LF,yF,XF(),EF),RE())}async _openRedirect(FF,LF,yF,EF){await this._originValidation(FF);return function(FF){gE().location.href=FF}(await YV(FF,LF,yF,XF(),EF)),new Promise((()=>{}))}_initialize(FF){const LF=FF._key();if(this.eventManagers[LF]){const{manager:FF,promise:yF}=this.eventManagers[LF];return FF?Promise.resolve(FF):(tF(yF,"If manager is not set, promise should be"),yF)}const yF=this.initAndGetManager(FF);return this.eventManagers[LF]={promise:yF},yF.catch((()=>{delete this.eventManagers[LF]})),yF}async initAndGetManager(FF){const LF=await async function(FF){const LF=await cV(FF),yF=gE().gapi;return gF(yF,FF,"internal-error"),LF.open({where:document.body,url:BV(FF),messageHandlersFilter:yF.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:hV,dontclear:!0},(LF=>new Promise((async(yF,EF)=>{await LF.restyle({setHideOnLeave:!1});const VF=wF(FF,"network-request-failed"),UF=gE().setTimeout((()=>{EF(VF)}),mV.get());function ZF(){gE().clearTimeout(UF),yF(LF)}LF.ping(ZF).then(ZF,(()=>{EF(VF)}))}))))}(FF),yF=new fV(FF);return LF.register("authEvent",(LF=>{gF(null===LF||void 0===LF?void 0:LF.authEvent,FF,"invalid-auth-event");return{status:yF.onEvent(LF.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[FF._key()]={manager:yF},this.iframes[FF._key()]=LF,yF}_isIframeWebStorageSupported(FF,LF){this.iframes[FF._key()].send(xV,{type:xV},(yF=>{var EF;const VF=null===(EF=null===yF||void 0===yF?void 0:yF[0])||void 0===EF?void 0:EF[xV];void 0!==VF&&LF(!!VF),MF(FF,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(FF){const LF=FF._key();return this.originValidationPromises[LF]||(this.originValidationPromises[LF]=nV(FF)),this.originValidationPromises[LF]}get _shouldInitProactively(){return QL()||AL()||vL()}};class iV{constructor(FF){this.factorId=FF}_process(FF,LF,yF){switch(LF.type){case"enroll":return this._finalizeEnroll(FF,LF.credential,yF);case"signin":return this._finalizeSignIn(FF,LF.credential);default:return fF("unexpected MultiFactorSessionType")}}}class dV extends iV{constructor(FF){super("phone"),this.credential=FF}static _fromCredential(FF){return new dV(FF)}_finalizeEnroll(FF,LF,yF){return function(FF,LF){return mF(FF,"POST","/v2/accounts/mfaEnrollment:finalize",cF(FF,LF))}(FF,{idToken:LF,displayName:yF,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(FF,LF){return function(FF,LF){return mF(FF,"POST","/v2/accounts/mfaSignIn:finalize",cF(FF,LF))}(FF,{mfaPendingCredential:LF,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class FU{constructor(){}static assertion(FF){return dV._fromCredential(FF)}}FU.FACTOR_ID="phone";class LU{static assertionForEnrollment(FF,LF){return yU._fromSecret(FF,LF)}static assertionForSignIn(FF,LF){return yU._fromEnrollmentId(FF,LF)}static async generateSecret(FF){const LF=FF;gF("undefined"!==typeof LF.auth,"internal-error");const yF=await(EF=LF.auth,VF={idToken:LF.credential,totpEnrollmentInfo:{}},mF(EF,"POST","/v2/accounts/mfaEnrollment:start",cF(EF,VF)));var EF,VF;return EU._fromStartTotpMfaEnrollmentResponse(yF,LF.auth)}}LU.FACTOR_ID="totp";class yU extends iV{constructor(FF,LF,yF){super("totp"),this.otp=FF,this.enrollmentId=LF,this.secret=yF}static _fromSecret(FF,LF){return new yU(LF,void 0,FF)}static _fromEnrollmentId(FF,LF){return new yU(LF,FF)}async _finalizeEnroll(FF,LF,yF){return gF("undefined"!==typeof this.secret,FF,"argument-error"),function(FF,LF){return mF(FF,"POST","/v2/accounts/mfaEnrollment:finalize",cF(FF,LF))}(FF,{idToken:LF,displayName:yF,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(FF,LF){gF(void 0!==this.enrollmentId&&void 0!==this.otp,FF,"argument-error");const yF={verificationCode:this.otp};return function(FF,LF){return mF(FF,"POST","/v2/accounts/mfaSignIn:finalize",cF(FF,LF))}(FF,{mfaPendingCredential:LF,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:yF})}}class EU{constructor(FF,LF,yF,EF,VF,UF,ZF){this.sessionInfo=UF,this.auth=ZF,this.secretKey=FF,this.hashingAlgorithm=LF,this.codeLength=yF,this.codeIntervalSeconds=EF,this.enrollmentCompletionDeadline=VF}static _fromStartTotpMfaEnrollmentResponse(FF,LF){return new EU(FF.totpSessionInfo.sharedSecretKey,FF.totpSessionInfo.hashingAlgorithm,FF.totpSessionInfo.verificationCodeLength,FF.totpSessionInfo.periodSec,new Date(FF.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),FF.totpSessionInfo.sessionInfo,LF)}_makeTotpVerificationInfo(FF){return{sessionInfo:this.sessionInfo,verificationCode:FF}}generateQrCodeUrl(FF,LF){var yF;let EF=!1;return(VU(FF)||VU(LF))&&(EF=!0),EF&&(VU(FF)&&(FF=(null===(yF=this.auth.currentUser)||void 0===yF?void 0:yF.email)||"unknownuser"),VU(LF)&&(LF=this.auth.name)),`otpauth://totp/${LF}:${FF}?secret=${this.secretKey}&issuer=${LF}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function VU(FF){return"undefined"===typeof FF||0===(null===FF||void 0===FF?void 0:FF.length)}var UU="@firebase/auth",ZU="0.23.2";class pU{constructor(FF){this.auth=FF,this.internalListeners=new Map}getUid(){var FF;return this.assertAuthConfigured(),(null===(FF=this.auth.currentUser)||void 0===FF?void 0:FF.uid)||null}async getToken(FF){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(FF)}}addAuthTokenListener(FF){if(this.assertAuthConfigured(),this.internalListeners.has(FF))return;const LF=this.auth.onIdTokenChanged((LF=>{FF((null===LF||void 0===LF?void 0:LF.stsTokenManager.accessToken)||null)}));this.internalListeners.set(FF,LF),this.updateProactiveRefresh()}removeAuthTokenListener(FF){this.assertAuthConfigured();const LF=this.internalListeners.get(FF);LF&&(this.internalListeners.delete(FF),LF(),this.updateProactiveRefresh())}assertAuthConfigured(){gF(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const uU=(0,EF.J)("authIdTokenMaxAge")||300;let HU=null;const NU=FF=>async LF=>{const yF=LF&&await LF.getIdTokenResult(),EF=yF&&((new Date).getTime()-Date.parse(yF.issuedAtTime))/1e3;if(EF&&EF>uU)return;const VF=null===yF||void 0===yF?void 0:yF.token;HU!==VF&&(HU=VF,await fetch(FF,{method:VF?"POST":"DELETE",headers:VF?{Authorization:`Bearer ${VF}`}:{}}))};function rU(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,VF.J)();const LF=(0,VF.w)(FF,"auth");if(LF.isInitialized())return LF.getImmediate();const yF=DL(FF,{popupRedirectResolver:TV,persistence:[cE,QE,wE]}),UF=(0,EF.J)("authTokenSyncURL");if(UF){const FF=NU(UF);VE(yF,FF,(()=>FF(yF.currentUser))),EE(yF,(LF=>FF(LF)))}const ZF=(0,EF.G)("auth");return ZF&&WL(yF,`http://${ZF}`),yF}var AU;AU="Browser",(0,VF.z)(new pF.f("auth",((FF,LF)=>{let{options:yF}=LF;const EF=FF.getProvider("app").getImmediate(),VF=FF.getProvider("heartbeat"),UF=FF.getProvider("app-check-internal"),{apiKey:ZF,authDomain:pF}=EF.options;gF(ZF&&!ZF.includes(":"),"invalid-api-key",{appName:EF.name});const uF={apiKey:ZF,authDomain:pF,clientPlatform:AU,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:ML(AU)},HF=new PL(EF,VF,UF,uF);return function(FF,LF){const yF=(null===LF||void 0===LF?void 0:LF.persistence)||[],EF=(Array.isArray(yF)?yF:[yF]).map(UL);(null===LF||void 0===LF?void 0:LF.errorMap)&&FF._updateErrorMap(LF.errorMap),FF._initializeWithPersistence(EF,null===LF||void 0===LF?void 0:LF.popupRedirectResolver)}(HF,yF),HF}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((FF,LF,yF)=>{FF.getProvider("auth-internal").initialize()}))),(0,VF.z)(new pF.f("auth-internal",(FF=>(FF=>new pU(FF))(nL(FF.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,VF.P)(UU,ZU,function(FF){switch(FF){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(AU)),(0,VF.P)(UU,ZU,"esm2017")}};Object.freeze(modules);for(const FF in modules)Object.freeze(modules[FF]);