/*! For license information please see vulf6.342.6f56b7d3.chunk.js.LICENSE.txt */
export const id = 342;
export const ids = [342];
export const modules = {
    44439: (ZZ, fZ, QZ) => {
        QZ.r(fZ), QZ.d(fZ, {
          ActionCodeOperation: () => CZ,
          ActionCodeURL: () => Bf,
          AuthCredential: () => Vf,
          AuthErrorCodes: () => zZ,
          EmailAuthCredential: () => mf,
          EmailAuthProvider: () => fQ,
          FacebookAuthProvider: () => GQ,
          FactorId: () => rZ,
          GithubAuthProvider: () => yQ,
          GoogleAuthProvider: () => pQ,
          OAuthCredential: () => xf,
          OAuthProvider: () => sQ,
          OperationType: () => IZ,
          PhoneAuthCredential: () => jf,
          PhoneAuthProvider: () => as,
          PhoneMultiFactorGenerator: () => GG,
          ProviderId: () => NZ,
          RecaptchaVerifier: () => xa,
          SAMLAuthProvider: () => NQ,
          SignInMethod: () => gZ,
          TotpMultiFactorGenerator: () => pG,
          TotpSecret: () => rG,
          TwitterAuthProvider: () => gQ,
          applyActionCode: () => tQ,
          beforeAuthStateChanged: () => pa,
          browserLocalPersistence: () => Ja,
          browserPopupRedirectResolver: () => QG,
          browserSessionPersistence: () => ba,
          checkActionCode: () => iQ,
          confirmPasswordReset: () => EQ,
          connectAuthEmulator: () => Pf,
          createUserWithEmailAndPassword: () => PQ,
          debugErrorMap: () => vZ,
          deleteUser: () => Ia,
          fetchSignInMethodsForEmail: () => YQ,
          getAdditionalUserInfo: () => Qa,
          getAuth: () => qG,
          getIdToken: () => TZ,
          getIdTokenResult: () => RZ,
          getMultiFactorResolver: () => va,
          getRedirectResult: () => Ss,
          inMemoryPersistence: () => yf,
          indexedDBLocalPersistence: () => ka,
          initializeAuth: () => Hf,
          initializeRecaptchaConfig: () => sa,
          isSignInWithEmailLink: () => VQ,
          linkWithCredential: () => AQ,
          linkWithPhoneNumber: () => Ba,
          linkWithPopup: () => Ks,
          linkWithRedirect: () => Ws,
          multiFactor: () => za,
          onAuthStateChanged: () => ya,
          onIdTokenChanged: () => Ga,
          parseActionCodeURL: () => ZQ,
          prodErrorMap: () => uZ,
          reauthenticateWithCredential: () => WQ,
          reauthenticateWithPhoneNumber: () => Zs,
          reauthenticateWithPopup: () => Cs,
          reauthenticateWithRedirect: () => As,
          reload: () => Zf,
          sendEmailVerification: () => OQ,
          sendPasswordResetEmail: () => dQ,
          sendSignInLinkToEmail: () => kQ,
          setPersistence: () => aa,
          signInAnonymously: () => vQ,
          signInWithCredential: () => bQ,
          signInWithCustomToken: () => SQ,
          signInWithEmailAndPassword: () => UQ,
          signInWithEmailLink: () => DQ,
          signInWithPhoneNumber: () => ja,
          signInWithPopup: () => Is,
          signInWithRedirect: () => bs,
          signOut: () => ga,
          unlink: () => hQ,
          updateCurrentUser: () => Na,
          updateEmail: () => RQ,
          updatePassword: () => mQ,
          updatePhoneNumber: () => Qs,
          updateProfile: () => TQ,
          useDeviceLanguage: () => ra,
          verifyBeforeUpdateEmail: () => FQ,
          verifyPasswordResetCode: () => HQ
        });
        var aZ = QZ(44420),
          sZ = QZ(44409);

        function GZ(ZZ, fZ) {
          var QZ = {};
          for (var aZ in ZZ) Object.prototype.hasOwnProperty.call(ZZ, aZ) && fZ.indexOf(aZ) < 0 && (QZ[aZ] = ZZ[aZ]);
          if (null != ZZ && "function" === typeof Object.getOwnPropertySymbols) {
            var sZ = 0;
            for (aZ = Object.getOwnPropertySymbols(ZZ); sZ < aZ.length; sZ++) fZ.indexOf(aZ[sZ]) < 0 && Object.prototype.propertyIsEnumerable.call(ZZ, aZ[sZ]) && (QZ[aZ[sZ]] = ZZ[aZ[sZ]])
          }
          return QZ
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var pZ = QZ(44425),
          yZ = QZ(44412);
        const rZ = {
            PHONE: "phone",
            TOTP: "totp"
          },
          NZ = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          gZ = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          IZ = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          CZ = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function KZ() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const vZ = function() {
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
          uZ = KZ,
          qZ = new aZ.h("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          zZ = {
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
          hZ = new pZ.e("@firebase/auth");

        function oZ(ZZ) {
          if (hZ.logLevel <= pZ.b.ERROR) {
            for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
            hZ.error(`Auth (${sZ.h}): ${ZZ}`, ...QZ)
          }
        }

        function nZ(ZZ) {
          for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
          throw AZ(ZZ, ...QZ)
        }

        function JZ(ZZ) {
          for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
          return AZ(ZZ, ...QZ)
        }

        function cZ(ZZ, fZ, QZ) {
          const sZ = Object.assign(Object.assign({}, uZ()), {
            [fZ]: QZ
          });
          return new aZ.h("auth", "Firebase", sZ).create(fZ, {
            appName: ZZ.name
          })
        }

        function bZ(ZZ, fZ, QZ) {
          if (!(fZ instanceof QZ)) throw QZ.name !== fZ.constructor.name && nZ(ZZ, "argument-error"), cZ(ZZ, "argument-error", `Type of ${fZ.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function AZ(ZZ) {
          for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
          if ("string" !== typeof ZZ) {
            const fZ = QZ[0],
              aZ = [...QZ.slice(1)];
            return aZ[0] && (aZ[0].appName = ZZ.name), ZZ._errorFactory.create(fZ, ...aZ)
          }
          return qZ.create(ZZ, ...QZ)
        }

        function WZ(ZZ, fZ) {
          if (!ZZ) {
            for (var QZ = arguments.length, aZ = new Array(QZ > 2 ? QZ - 2 : 0), sZ = 2; sZ < QZ; sZ++) aZ[sZ - 2] = arguments[sZ];
            throw AZ(fZ, ...aZ)
          }
        }

        function SZ(ZZ) {
          const fZ = "INTERNAL ASSERTION FAILED: " + ZZ;
          throw oZ(fZ), new Error(fZ)
        }

        function LZ(ZZ, fZ) {
          ZZ || SZ(fZ)
        }

        function eZ() {
          var ZZ;
          return "undefined" !== typeof self && (null === (ZZ = self.location) || void 0 === ZZ ? void 0 : ZZ.href) || ""
        }

        function MZ() {
          return "http:" === XZ() || "https:" === XZ()
        }

        function XZ() {
          var ZZ;
          return "undefined" !== typeof self && (null === (ZZ = self.location) || void 0 === ZZ ? void 0 : ZZ.protocol) || null
        }
        class dZ {
          constructor(ZZ, fZ) {
            this.shortDelay = ZZ, this.longDelay = fZ, LZ(fZ > ZZ, "Short delay should be less than long delay!"), this.isMobile = (0, aZ.gb)() || (0, aZ.jb)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (MZ() || (0, aZ.Z)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function EZ(ZZ, fZ) {
          LZ(ZZ.emulator, "Emulator should always be set here");
          const {
            url: QZ
          } = ZZ.emulator;
          return fZ ? `${QZ}${fZ.startsWith("/")?fZ.slice(1):fZ}` : QZ
        }
        class tZ {
          static initialize(ZZ, fZ, QZ) {
            this.fetchImpl = ZZ, fZ && (this.headersImpl = fZ), QZ && (this.responseImpl = QZ)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void SZ("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void SZ("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void SZ("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const iZ = {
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
          HZ = new dZ(3e4, 6e4);

        function PZ(ZZ, fZ) {
          return ZZ.tenantId && !fZ.tenantId ? Object.assign(Object.assign({}, fZ), {
            tenantId: ZZ.tenantId
          }) : fZ
        }
        async function UZ(ZZ, fZ, QZ, sZ) {
          return kZ(ZZ, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let GZ = {},
              pZ = {};
            sZ && ("GET" === fZ ? pZ = sZ : GZ = {
              body: JSON.stringify(sZ)
            });
            const yZ = (0, aZ.pb)(Object.assign({
                key: ZZ.config.apiKey
              }, pZ)).slice(1),
              rZ = await ZZ._getAdditionalHeaders();
            return rZ["Content-Type"] = "application/json", ZZ.languageCode && (rZ["X-Firebase-Locale"] = ZZ.languageCode), tZ.fetch()(DZ(ZZ, ZZ.config.apiHost, QZ, yZ), Object.assign({
              method: fZ,
              headers: rZ,
              referrerPolicy: "no-referrer"
            }, GZ))
          }))
        }
        async function kZ(ZZ, fZ, QZ) {
          ZZ._canInitEmulator = !1;
          const sZ = Object.assign(Object.assign({}, iZ), fZ);
          try {
            const fZ = new YZ(ZZ),
              aZ = await Promise.race([QZ(), fZ.promise]);
            fZ.clearNetworkTimeout();
            const GZ = await aZ.json();
            if ("needConfirmation" in GZ) throw OZ(ZZ, "account-exists-with-different-credential", GZ);
            if (aZ.ok && !("errorMessage" in GZ)) return GZ;
            {
              const fZ = aZ.ok ? GZ.errorMessage : GZ.error.message,
                [QZ, pZ] = fZ.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === QZ) throw OZ(ZZ, "credential-already-in-use", GZ);
              if ("EMAIL_EXISTS" === QZ) throw OZ(ZZ, "email-already-in-use", GZ);
              if ("USER_DISABLED" === QZ) throw OZ(ZZ, "user-disabled", GZ);
              const yZ = sZ[QZ] || QZ.toLowerCase().replace(/[_\s]+/g, "-");
              if (pZ) throw cZ(ZZ, yZ, pZ);
              nZ(ZZ, yZ)
            }
          } catch (GZ) {
            if (GZ instanceof aZ.k) throw GZ;
            nZ(ZZ, "network-request-failed", {
              message: String(GZ)
            })
          }
        }
        async function VZ(ZZ, fZ, QZ, aZ) {
          let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const GZ = await UZ(ZZ, fZ, QZ, aZ, sZ);
          return "mfaPendingCredential" in GZ && nZ(ZZ, "multi-factor-auth-required", {
            _serverResponse: GZ
          }), GZ
        }

        function DZ(ZZ, fZ, QZ, aZ) {
          const sZ = `${fZ}${QZ}?${aZ}`;
          return ZZ.config.emulator ? EZ(ZZ.config, sZ) : `${ZZ.config.apiScheme}://${sZ}`
        }
        class YZ {
          constructor(ZZ) {
            this.auth = ZZ, this.timer = null, this.promise = new Promise(((ZZ, fZ) => {
              this.timer = setTimeout((() => fZ(JZ(this.auth, "network-request-failed"))), HZ.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function OZ(ZZ, fZ, QZ) {
          const aZ = {
            appName: ZZ.name
          };
          QZ.email && (aZ.email = QZ.email), QZ.phoneNumber && (aZ.phoneNumber = QZ.phoneNumber);
          const sZ = JZ(ZZ, fZ, aZ);
          return sZ.customData._tokenResponse = QZ, sZ
        }

        function FZ(ZZ) {
          if (ZZ) try {
            const fZ = new Date(Number(ZZ));
            if (!isNaN(fZ.getTime())) return fZ.toUTCString()
          } catch (fZ) {}
        }

        function TZ(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, aZ.U)(ZZ).getIdToken(fZ)
        }
        async function RZ(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const QZ = (0, aZ.U)(ZZ),
            sZ = await QZ.getIdToken(fZ),
            GZ = lZ(sZ);
          WZ(GZ && GZ.exp && GZ.auth_time && GZ.iat, QZ.auth, "internal-error");
          const pZ = "object" === typeof GZ.firebase ? GZ.firebase : void 0,
            yZ = null === pZ || void 0 === pZ ? void 0 : pZ.sign_in_provider;
          return {
            claims: GZ,
            token: sZ,
            authTime: FZ(mZ(GZ.auth_time)),
            issuedAtTime: FZ(mZ(GZ.iat)),
            expirationTime: FZ(mZ(GZ.exp)),
            signInProvider: yZ || null,
            signInSecondFactor: (null === pZ || void 0 === pZ ? void 0 : pZ.sign_in_second_factor) || null
          }
        }

        function mZ(ZZ) {
          return 1e3 * Number(ZZ)
        }

        function lZ(ZZ) {
          const [fZ, QZ, sZ] = ZZ.split(".");
          if (void 0 === fZ || void 0 === QZ || void 0 === sZ) return oZ("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const ZZ = (0, aZ.s)(QZ);
            return ZZ ? JSON.parse(ZZ) : (oZ("Failed to decode base64 JWT payload"), null)
          } catch (GZ) {
            return oZ("Caught error parsing JWT payload as JSON", null === GZ || void 0 === GZ ? void 0 : GZ.toString()), null
          }
        }
        async function xZ(ZZ, fZ) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return fZ;
          try {
            return await fZ
          } catch (QZ) {
            throw QZ instanceof aZ.k && function(ZZ) {
              let {
                code: fZ
              } = ZZ;
              return "auth/user-disabled" === fZ || "auth/user-token-expired" === fZ
            }(QZ) && ZZ.auth.currentUser === ZZ && await ZZ.auth.signOut(), QZ
          }
        }
        class wZ {
          constructor(ZZ) {
            this.user = ZZ, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(ZZ) {
            var fZ;
            if (ZZ) {
              const ZZ = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), ZZ
            } {
              this.errorBackoff = 3e4;
              const ZZ = (null !== (fZ = this.user.stsTokenManager.expirationTime) && void 0 !== fZ ? fZ : 0) - Date.now() - 3e5;
              return Math.max(0, ZZ)
            }
          }
          schedule() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const fZ = this.getInterval(ZZ);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), fZ)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (ZZ) {
              return void("auth/network-request-failed" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class jZ {
          constructor(ZZ, fZ) {
            this.createdAt = ZZ, this.lastLoginAt = fZ, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = FZ(this.lastLoginAt), this.creationTime = FZ(this.createdAt)
          }
          _copy(ZZ) {
            this.createdAt = ZZ.createdAt, this.lastLoginAt = ZZ.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function BZ(ZZ) {
          var fZ;
          const QZ = ZZ.auth,
            aZ = await ZZ.getIdToken(),
            sZ = await xZ(ZZ, async function(ZZ, fZ) {
              return UZ(ZZ, "POST", "/v1/accounts:lookup", fZ)
            }(QZ, {
              idToken: aZ
            }));
          WZ(null === sZ || void 0 === sZ ? void 0 : sZ.users.length, QZ, "internal-error");
          const pZ = sZ.users[0];
          ZZ._notifyReloadListener(pZ);
          const yZ = (null === (fZ = pZ.providerUserInfo) || void 0 === fZ ? void 0 : fZ.length) ? pZ.providerUserInfo.map((ZZ => {
            var {
              providerId: fZ
            } = ZZ, QZ = GZ(ZZ, ["providerId"]);
            return {
              providerId: fZ,
              uid: QZ.rawId || "",
              displayName: QZ.displayName || null,
              email: QZ.email || null,
              phoneNumber: QZ.phoneNumber || null,
              photoURL: QZ.photoUrl || null
            }
          })) : [];
          const rZ = (NZ = ZZ.providerData, gZ = yZ, [...NZ.filter((ZZ => !gZ.some((fZ => fZ.providerId === ZZ.providerId)))), ...gZ]);
          var NZ, gZ;
          const IZ = ZZ.isAnonymous,
            CZ = !(ZZ.email && pZ.passwordHash) && !(null === rZ || void 0 === rZ ? void 0 : rZ.length),
            KZ = !!IZ && CZ,
            vZ = {
              uid: pZ.localId,
              displayName: pZ.displayName || null,
              photoURL: pZ.photoUrl || null,
              email: pZ.email || null,
              emailVerified: pZ.emailVerified || !1,
              phoneNumber: pZ.phoneNumber || null,
              tenantId: pZ.tenantId || null,
              providerData: rZ,
              metadata: new jZ(pZ.createdAt, pZ.lastLoginAt),
              isAnonymous: KZ
            };
          Object.assign(ZZ, vZ)
        }
        async function Zf(ZZ) {
          const fZ = (0, aZ.U)(ZZ);
          await BZ(fZ), await fZ.auth._persistUserIfCurrent(fZ), fZ.auth._notifyListenersIfCurrent(fZ)
        }
        class ff {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(ZZ) {
            WZ(ZZ.idToken, "internal-error"), WZ("undefined" !== typeof ZZ.idToken, "internal-error"), WZ("undefined" !== typeof ZZ.refreshToken, "internal-error");
            const fZ = "expiresIn" in ZZ && "undefined" !== typeof ZZ.expiresIn ? Number(ZZ.expiresIn) : function(ZZ) {
              const fZ = lZ(ZZ);
              return WZ(fZ, "internal-error"), WZ("undefined" !== typeof fZ.exp, "internal-error"), WZ("undefined" !== typeof fZ.iat, "internal-error"), Number(fZ.exp) - Number(fZ.iat)
            }(ZZ.idToken);
            this.updateTokensAndExpiration(ZZ.idToken, ZZ.refreshToken, fZ)
          }
          async getToken(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return WZ(!this.accessToken || this.refreshToken, ZZ, "user-token-expired"), fZ || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(ZZ, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(ZZ, fZ) {
            const {
              accessToken: QZ,
              refreshToken: sZ,
              expiresIn: GZ
            } = await async function(ZZ, fZ) {
              const QZ = await kZ(ZZ, {}, (async () => {
                const QZ = (0, aZ.pb)({
                    grant_type: "refresh_token",
                    refresh_token: fZ
                  }).slice(1),
                  {
                    tokenApiHost: sZ,
                    apiKey: GZ
                  } = ZZ.config,
                  pZ = DZ(ZZ, sZ, "/v1/token", `key=${GZ}`),
                  yZ = await ZZ._getAdditionalHeaders();
                return yZ["Content-Type"] = "application/x-www-form-urlencoded", tZ.fetch()(pZ, {
                  method: "POST",
                  headers: yZ,
                  body: QZ
                })
              }));
              return {
                accessToken: QZ.access_token,
                expiresIn: QZ.expires_in,
                refreshToken: QZ.refresh_token
              }
            }(ZZ, fZ);
            this.updateTokensAndExpiration(QZ, sZ, Number(GZ))
          }
          updateTokensAndExpiration(ZZ, fZ, QZ) {
            this.refreshToken = fZ || null, this.accessToken = ZZ || null, this.expirationTime = Date.now() + 1e3 * QZ
          }
          static fromJSON(ZZ, fZ) {
            const {
              refreshToken: QZ,
              accessToken: aZ,
              expirationTime: sZ
            } = fZ, GZ = new ff;
            return QZ && (WZ("string" === typeof QZ, "internal-error", {
              appName: ZZ
            }), GZ.refreshToken = QZ), aZ && (WZ("string" === typeof aZ, "internal-error", {
              appName: ZZ
            }), GZ.accessToken = aZ), sZ && (WZ("number" === typeof sZ, "internal-error", {
              appName: ZZ
            }), GZ.expirationTime = sZ), GZ
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(ZZ) {
            this.accessToken = ZZ.accessToken, this.refreshToken = ZZ.refreshToken, this.expirationTime = ZZ.expirationTime
          }
          _clone() {
            return Object.assign(new ff, this.toJSON())
          }
          _performRefresh() {
            return SZ("not implemented")
          }
        }

        function Qf(ZZ, fZ) {
          WZ("string" === typeof ZZ || "undefined" === typeof ZZ, "internal-error", {
            appName: fZ
          })
        }
        class af {
          constructor(ZZ) {
            var {
              uid: fZ,
              auth: QZ,
              stsTokenManager: aZ
            } = ZZ, sZ = GZ(ZZ, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new wZ(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = fZ, this.auth = QZ, this.stsTokenManager = aZ, this.accessToken = aZ.accessToken, this.displayName = sZ.displayName || null, this.email = sZ.email || null, this.emailVerified = sZ.emailVerified || !1, this.phoneNumber = sZ.phoneNumber || null, this.photoURL = sZ.photoURL || null, this.isAnonymous = sZ.isAnonymous || !1, this.tenantId = sZ.tenantId || null, this.providerData = sZ.providerData ? [...sZ.providerData] : [], this.metadata = new jZ(sZ.createdAt || void 0, sZ.lastLoginAt || void 0)
          }
          async getIdToken(ZZ) {
            const fZ = await xZ(this, this.stsTokenManager.getToken(this.auth, ZZ));
            return WZ(fZ, this.auth, "internal-error"), this.accessToken !== fZ && (this.accessToken = fZ, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), fZ
          }
          getIdTokenResult(ZZ) {
            return RZ(this, ZZ)
          }
          reload() {
            return Zf(this)
          }
          _assign(ZZ) {
            this !== ZZ && (WZ(this.uid === ZZ.uid, this.auth, "internal-error"), this.displayName = ZZ.displayName, this.photoURL = ZZ.photoURL, this.email = ZZ.email, this.emailVerified = ZZ.emailVerified, this.phoneNumber = ZZ.phoneNumber, this.isAnonymous = ZZ.isAnonymous, this.tenantId = ZZ.tenantId, this.providerData = ZZ.providerData.map((ZZ => Object.assign({}, ZZ))), this.metadata._copy(ZZ.metadata), this.stsTokenManager._assign(ZZ.stsTokenManager))
          }
          _clone(ZZ) {
            const fZ = new af(Object.assign(Object.assign({}, this), {
              auth: ZZ,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return fZ.metadata._copy(this.metadata), fZ
          }
          _onReload(ZZ) {
            WZ(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = ZZ, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(ZZ) {
            this.reloadListener ? this.reloadListener(ZZ) : this.reloadUserInfo = ZZ
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              QZ = !1;
            ZZ.idToken && ZZ.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(ZZ), QZ = !0), fZ && await BZ(this), await this.auth._persistUserIfCurrent(this), QZ && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const ZZ = await this.getIdToken();
            return await xZ(this, async function(ZZ, fZ) {
              return UZ(ZZ, "POST", "/v1/accounts:delete", fZ)
            }(this.auth, {
              idToken: ZZ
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
              providerData: this.providerData.map((ZZ => Object.assign({}, ZZ))),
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
          static _fromJSON(ZZ, fZ) {
            var QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ;
            const gZ = null !== (QZ = fZ.displayName) && void 0 !== QZ ? QZ : void 0,
              IZ = null !== (aZ = fZ.email) && void 0 !== aZ ? aZ : void 0,
              CZ = null !== (sZ = fZ.phoneNumber) && void 0 !== sZ ? sZ : void 0,
              KZ = null !== (GZ = fZ.photoURL) && void 0 !== GZ ? GZ : void 0,
              vZ = null !== (pZ = fZ.tenantId) && void 0 !== pZ ? pZ : void 0,
              uZ = null !== (yZ = fZ._redirectEventId) && void 0 !== yZ ? yZ : void 0,
              qZ = null !== (rZ = fZ.createdAt) && void 0 !== rZ ? rZ : void 0,
              zZ = null !== (NZ = fZ.lastLoginAt) && void 0 !== NZ ? NZ : void 0,
              {
                uid: hZ,
                emailVerified: oZ,
                isAnonymous: nZ,
                providerData: JZ,
                stsTokenManager: cZ
              } = fZ;
            WZ(hZ && cZ, ZZ, "internal-error");
            const bZ = ff.fromJSON(this.name, cZ);
            WZ("string" === typeof hZ, ZZ, "internal-error"), Qf(gZ, ZZ.name), Qf(IZ, ZZ.name), WZ("boolean" === typeof oZ, ZZ, "internal-error"), WZ("boolean" === typeof nZ, ZZ, "internal-error"), Qf(CZ, ZZ.name), Qf(KZ, ZZ.name), Qf(vZ, ZZ.name), Qf(uZ, ZZ.name), Qf(qZ, ZZ.name), Qf(zZ, ZZ.name);
            const AZ = new af({
              uid: hZ,
              auth: ZZ,
              email: IZ,
              emailVerified: oZ,
              displayName: gZ,
              isAnonymous: nZ,
              photoURL: KZ,
              phoneNumber: CZ,
              tenantId: vZ,
              stsTokenManager: bZ,
              createdAt: qZ,
              lastLoginAt: zZ
            });
            return JZ && Array.isArray(JZ) && (AZ.providerData = JZ.map((ZZ => Object.assign({}, ZZ)))), uZ && (AZ._redirectEventId = uZ), AZ
          }
          static async _fromIdTokenResponse(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const aZ = new ff;
            aZ.updateFromServerResponse(fZ);
            const sZ = new af({
              uid: fZ.localId,
              auth: ZZ,
              stsTokenManager: aZ,
              isAnonymous: QZ
            });
            return await BZ(sZ), sZ
          }
        }
        const sf = new Map;

        function Gf(ZZ) {
          LZ(ZZ instanceof Function, "Expected a class definition");
          let fZ = sf.get(ZZ);
          return fZ ? (LZ(fZ instanceof ZZ, "Instance stored in cache mismatched with class"), fZ) : (fZ = new ZZ, sf.set(ZZ, fZ), fZ)
        }
        class pf {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(ZZ, fZ) {
            this.storage[ZZ] = fZ
          }
          async _get(ZZ) {
            const fZ = this.storage[ZZ];
            return void 0 === fZ ? null : fZ
          }
          async _remove(ZZ) {
            delete this.storage[ZZ]
          }
          _addListener(ZZ, fZ) {}
          _removeListener(ZZ, fZ) {}
        }
        pf.type = "NONE";
        const yf = pf;

        function rf(ZZ, fZ, QZ) {
          return `firebase:${ZZ}:${fZ}:${QZ}`
        }
        class Nf {
          constructor(ZZ, fZ, QZ) {
            this.persistence = ZZ, this.auth = fZ, this.userKey = QZ;
            const {
              config: aZ,
              name: sZ
            } = this.auth;
            this.fullUserKey = rf(this.userKey, aZ.apiKey, sZ), this.fullPersistenceKey = rf("persistence", aZ.apiKey, sZ), this.boundEventHandler = fZ._onStorageEvent.bind(fZ), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(ZZ) {
            return this.persistence._set(this.fullUserKey, ZZ.toJSON())
          }
          async getCurrentUser() {
            const ZZ = await this.persistence._get(this.fullUserKey);
            return ZZ ? af._fromJSON(this.auth, ZZ) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(ZZ) {
            if (this.persistence === ZZ) return;
            const fZ = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = ZZ, fZ ? this.setCurrentUser(fZ) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!fZ.length) return new Nf(Gf(yf), ZZ, QZ);
            const aZ = (await Promise.all(fZ.map((async ZZ => {
              if (await ZZ._isAvailable()) return ZZ
            })))).filter((ZZ => ZZ));
            let sZ = aZ[0] || Gf(yf);
            const GZ = rf(QZ, ZZ.config.apiKey, ZZ.name);
            let pZ = null;
            for (const NZ of fZ) try {
              const fZ = await NZ._get(GZ);
              if (fZ) {
                const QZ = af._fromJSON(ZZ, fZ);
                NZ !== sZ && (pZ = QZ), sZ = NZ;
                break
              }
            } catch (rZ) {}
            const yZ = aZ.filter((ZZ => ZZ._shouldAllowMigration));
            return sZ._shouldAllowMigration && yZ.length ? (sZ = yZ[0], pZ && await sZ._set(GZ, pZ.toJSON()), await Promise.all(fZ.map((async ZZ => {
              if (ZZ !== sZ) try {
                await ZZ._remove(GZ)
              } catch (rZ) {}
            }))), new Nf(sZ, ZZ, QZ)) : new Nf(sZ, ZZ, QZ)
          }
        }

        function gf(ZZ) {
          const fZ = ZZ.toLowerCase();
          if (fZ.includes("opera/") || fZ.includes("opr/") || fZ.includes("opios/")) return "Opera";
          if (vf(fZ)) return "IEMobile";
          if (fZ.includes("msie") || fZ.includes("trident/")) return "IE";
          if (fZ.includes("edge/")) return "Edge";
          if (If(fZ)) return "Firefox";
          if (fZ.includes("silk/")) return "Silk";
          if (qf(fZ)) return "Blackberry";
          if (zf(fZ)) return "Webos";
          if (Cf(fZ)) return "Safari";
          if ((fZ.includes("chrome/") || Kf(fZ)) && !fZ.includes("edge/")) return "Chrome";
          if (uf(fZ)) return "Android";
          {
            const fZ = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              QZ = ZZ.match(fZ);
            if (2 === (null === QZ || void 0 === QZ ? void 0 : QZ.length)) return QZ[1]
          }
          return "Other"
        }

        function If() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, aZ.X)();
          return /firefox\//i.test(ZZ)
        }

        function Cf() {
          const ZZ = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, aZ.X)()).toLowerCase();
          return ZZ.includes("safari/") && !ZZ.includes("chrome/") && !ZZ.includes("crios/") && !ZZ.includes("android")
        }

        function Kf() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, aZ.X)();
          return /crios\//i.test(ZZ)
        }

        function vf() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, aZ.X)();
          return /iemobile/i.test(ZZ)
        }

        function uf() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, aZ.X)();
          return /android/i.test(ZZ)
        }

        function qf() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, aZ.X)();
          return /blackberry/i.test(ZZ)
        }

        function zf() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, aZ.X)();
          return /webos/i.test(ZZ)
        }

        function hf() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, aZ.X)();
          return /iphone|ipad|ipod/i.test(ZZ) || /macintosh/i.test(ZZ) && /mobile/i.test(ZZ)
        }

        function of() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, aZ.X)();
          return hf(ZZ) || uf(ZZ) || zf(ZZ) || qf(ZZ) || /windows phone/i.test(ZZ) || vf(ZZ)
        }

        function nf(ZZ) {
          let fZ, QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (ZZ) {
            case "Browser":
              fZ = gf((0, aZ.X)());
              break;
            case "Worker":
              fZ = `${gf((0,aZ.X)())}-${ZZ}`;
              break;
            default:
              fZ = ZZ
          }
          const GZ = QZ.length ? QZ.join(",") : "FirebaseCore-web";
          return `${fZ}/JsCore/${sZ.h}/${GZ}`
        }
        async function Jf(ZZ, fZ) {
          return UZ(ZZ, "GET", "/v2/recaptchaConfig", PZ(ZZ, fZ))
        }

        function bf(ZZ) {
          return void 0 !== ZZ && void 0 !== ZZ.getResponse
        }

        function Af(ZZ) {
          return void 0 !== ZZ && void 0 !== ZZ.enterprise
        }
        class Wf {
          constructor(ZZ) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === ZZ.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = ZZ.recaptchaKey.split("/")[3], this.emailPasswordEnabled = ZZ.recaptchaEnforcementState.some((ZZ => "EMAIL_PASSWORD_PROVIDER" === ZZ.provider && "OFF" !== ZZ.enforcementState))
          }
        }

        function Sf(ZZ) {
          return new Promise(((fZ, QZ) => {
            const aZ = document.createElement("script");
            aZ.setAttribute("src", ZZ), aZ.onload = fZ, aZ.onerror = ZZ => {
                const fZ = JZ("internal-error");
                fZ.customData = ZZ, QZ(fZ)
              }, aZ.type = "text/javascript", aZ.charset = "UTF-8",
              function() {
                var ZZ, fZ;
                return null !== (fZ = null === (ZZ = document.getElementsByTagName("head")) || void 0 === ZZ ? void 0 : ZZ[0]) && void 0 !== fZ ? fZ : document
              }().appendChild(aZ)
          }))
        }

        function Lf(ZZ) {
          return `__${ZZ}${Math.floor(1e6*Math.random())}`
        }
        class ef {
          constructor(ZZ) {
            this.type = "recaptcha-enterprise", this.auth = Ef(ZZ)
          }
          async verify() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function QZ(fZ, QZ, aZ) {
              const sZ = window.grecaptcha;
              Af(sZ) ? sZ.enterprise.ready((() => {
                sZ.enterprise.execute(fZ, {
                  action: ZZ
                }).then((ZZ => {
                  QZ(ZZ)
                })).catch((() => {
                  QZ("NO_RECAPTCHA")
                }))
              })) : aZ(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((ZZ, aZ) => {
              (async function(ZZ) {
                if (!fZ) {
                  if (null == ZZ.tenantId && null != ZZ._agentRecaptchaConfig) return ZZ._agentRecaptchaConfig.siteKey;
                  if (null != ZZ.tenantId && void 0 !== ZZ._tenantRecaptchaConfigs[ZZ.tenantId]) return ZZ._tenantRecaptchaConfigs[ZZ.tenantId].siteKey
                }
                return new Promise((async (fZ, QZ) => {
                  Jf(ZZ, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((aZ => {
                    if (void 0 !== aZ.recaptchaKey) {
                      const QZ = new Wf(aZ);
                      return null == ZZ.tenantId ? ZZ._agentRecaptchaConfig = QZ : ZZ._tenantRecaptchaConfigs[ZZ.tenantId] = QZ, fZ(QZ.siteKey)
                    }
                    QZ(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((ZZ => {
                    QZ(ZZ)
                  }))
                }))
              })(this.auth).then((sZ => {
                if (!fZ && Af(window.grecaptcha)) QZ(sZ, ZZ, aZ);
                else {
                  if ("undefined" === typeof window) return void aZ(new Error("RecaptchaVerifier is only supported in browser"));
                  Sf("https://www.google.com/recaptcha/enterprise.js?render=" + sZ).then((() => {
                    QZ(sZ, ZZ, aZ)
                  })).catch((ZZ => {
                    aZ(ZZ)
                  }))
                }
              })).catch((ZZ => {
                aZ(ZZ)
              }))
            }))
          }
        }
        async function Mf(ZZ, fZ, QZ) {
          let aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const sZ = new ef(ZZ);
          let GZ;
          try {
            GZ = await sZ.verify(QZ)
          } catch (yZ) {
            GZ = await sZ.verify(QZ, !0)
          }
          const pZ = Object.assign({}, fZ);
          return aZ ? Object.assign(pZ, {
            captchaResp: GZ
          }) : Object.assign(pZ, {
            captchaResponse: GZ
          }), Object.assign(pZ, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(pZ, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), pZ
        }
        class Xf {
          constructor(ZZ) {
            this.auth = ZZ, this.queue = []
          }
          pushCallback(ZZ, fZ) {
            const QZ = fZ => new Promise(((QZ, aZ) => {
              try {
                QZ(ZZ(fZ))
              } catch (sZ) {
                aZ(sZ)
              }
            }));
            QZ.onAbort = fZ, this.queue.push(QZ);
            const aZ = this.queue.length - 1;
            return () => {
              this.queue[aZ] = () => Promise.resolve()
            }
          }
          async runMiddleware(ZZ) {
            if (this.auth.currentUser === ZZ) return;
            const fZ = [];
            try {
              for (const QZ of this.queue) await QZ(ZZ), QZ.onAbort && fZ.push(QZ.onAbort)
            } catch (QZ) {
              fZ.reverse();
              for (const ZZ of fZ) try {
                ZZ()
              } catch (aZ) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === QZ || void 0 === QZ ? void 0 : QZ.message
              })
            }
          }
        }
        class df {
          constructor(ZZ, fZ, QZ, aZ) {
            this.app = ZZ, this.heartbeatServiceProvider = fZ, this.appCheckServiceProvider = QZ, this.config = aZ, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new tf(this), this.idTokenSubscription = new tf(this), this.beforeStateQueue = new Xf(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = qZ, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = ZZ.name, this.clientVersion = aZ.sdkClientVersion
          }
          _initializeWithPersistence(ZZ, fZ) {
            return fZ && (this._popupRedirectResolver = Gf(fZ)), this._initializationPromise = this.queue((async () => {
              var QZ, aZ;
              if (!this._deleted && (this.persistenceManager = await Nf.create(this, ZZ), !this._deleted)) {
                if (null === (QZ = this._popupRedirectResolver) || void 0 === QZ ? void 0 : QZ._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (sZ) {}
                await this.initializeCurrentUser(fZ), this.lastNotifiedUid = (null === (aZ = this.currentUser) || void 0 === aZ ? void 0 : aZ.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const ZZ = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || ZZ ? this.currentUser && ZZ && this.currentUser.uid === ZZ.uid ? (this._currentUser._assign(ZZ), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(ZZ, !0) : void 0
          }
          async initializeCurrentUser(ZZ) {
            var fZ;
            const QZ = await this.assertedPersistence.getCurrentUser();
            let aZ = QZ,
              sZ = !1;
            if (ZZ && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const QZ = null === (fZ = this.redirectUser) || void 0 === fZ ? void 0 : fZ._redirectEventId,
                GZ = null === aZ || void 0 === aZ ? void 0 : aZ._redirectEventId,
                pZ = await this.tryRedirectSignIn(ZZ);
              QZ && QZ !== GZ || !(null === pZ || void 0 === pZ ? void 0 : pZ.user) || (aZ = pZ.user, sZ = !0)
            }
            if (!aZ) return this.directlySetCurrentUser(null);
            if (!aZ._redirectEventId) {
              if (sZ) try {
                await this.beforeStateQueue.runMiddleware(aZ)
              } catch (GZ) {
                aZ = QZ, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(GZ)))
              }
              return aZ ? this.reloadAndSetCurrentUserOrClear(aZ) : this.directlySetCurrentUser(null)
            }
            return WZ(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === aZ._redirectEventId ? this.directlySetCurrentUser(aZ) : this.reloadAndSetCurrentUserOrClear(aZ)
          }
          async tryRedirectSignIn(ZZ) {
            let fZ = null;
            try {
              fZ = await this._popupRedirectResolver._completeRedirectFn(this, ZZ, !0)
            } catch (QZ) {
              await this._setRedirectUser(null)
            }
            return fZ
          }
          async reloadAndSetCurrentUserOrClear(ZZ) {
            try {
              await BZ(ZZ)
            } catch (fZ) {
              if ("auth/network-request-failed" !== (null === fZ || void 0 === fZ ? void 0 : fZ.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(ZZ)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const ZZ = navigator;
              return ZZ.languages && ZZ.languages[0] || ZZ.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(ZZ) {
            const fZ = ZZ ? (0, aZ.U)(ZZ) : null;
            return fZ && WZ(fZ.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(fZ && fZ._clone(this))
          }
          async _updateCurrentUser(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return ZZ && WZ(this.tenantId === ZZ.tenantId, this, "tenant-id-mismatch"), fZ || await this.beforeStateQueue.runMiddleware(ZZ), this.queue((async () => {
              await this.directlySetCurrentUser(ZZ), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(ZZ) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(Gf(ZZ))
            }))
          }
          async initializeRecaptchaConfig() {
            const ZZ = await Jf(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              fZ = new Wf(ZZ);
            if (null == this.tenantId ? this._agentRecaptchaConfig = fZ : this._tenantRecaptchaConfigs[this.tenantId] = fZ, fZ.emailPasswordEnabled) {
              new ef(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(ZZ) {
            this._errorFactory = new aZ.h("auth", "Firebase", ZZ())
          }
          onAuthStateChanged(ZZ, fZ, QZ) {
            return this.registerStateListener(this.authStateSubscription, ZZ, fZ, QZ)
          }
          beforeAuthStateChanged(ZZ, fZ) {
            return this.beforeStateQueue.pushCallback(ZZ, fZ)
          }
          onIdTokenChanged(ZZ, fZ, QZ) {
            return this.registerStateListener(this.idTokenSubscription, ZZ, fZ, QZ)
          }
          toJSON() {
            var ZZ;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (ZZ = this._currentUser) || void 0 === ZZ ? void 0 : ZZ.toJSON()
            }
          }
          async _setRedirectUser(ZZ, fZ) {
            const QZ = await this.getOrInitRedirectPersistenceManager(fZ);
            return null === ZZ ? QZ.removeCurrentUser() : QZ.setCurrentUser(ZZ)
          }
          async getOrInitRedirectPersistenceManager(ZZ) {
            if (!this.redirectPersistenceManager) {
              const fZ = ZZ && Gf(ZZ) || this._popupRedirectResolver;
              WZ(fZ, this, "argument-error"), this.redirectPersistenceManager = await Nf.create(this, [Gf(fZ._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(ZZ) {
            var fZ, QZ;
            return this._isInitialized && await this.queue((async () => {})), (null === (fZ = this._currentUser) || void 0 === fZ ? void 0 : fZ._redirectEventId) === ZZ ? this._currentUser : (null === (QZ = this.redirectUser) || void 0 === QZ ? void 0 : QZ._redirectEventId) === ZZ ? this.redirectUser : null
          }
          async _persistUserIfCurrent(ZZ) {
            if (ZZ === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(ZZ)))
          }
          _notifyListenersIfCurrent(ZZ) {
            ZZ === this.currentUser && this.notifyAuthListeners()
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
            var ZZ, fZ;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const QZ = null !== (fZ = null === (ZZ = this.currentUser) || void 0 === ZZ ? void 0 : ZZ.uid) && void 0 !== fZ ? fZ : null;
            this.lastNotifiedUid !== QZ && (this.lastNotifiedUid = QZ, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(ZZ, fZ, QZ, aZ) {
            if (this._deleted) return () => {};
            const sZ = "function" === typeof fZ ? fZ : fZ.next.bind(fZ),
              GZ = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return WZ(GZ, this, "internal-error"), GZ.then((() => sZ(this.currentUser))), "function" === typeof fZ ? ZZ.addObserver(fZ, QZ, aZ) : ZZ.addObserver(fZ)
          }
          async directlySetCurrentUser(ZZ) {
            this.currentUser && this.currentUser !== ZZ && this._currentUser._stopProactiveRefresh(), ZZ && this.isProactiveRefreshEnabled && ZZ._startProactiveRefresh(), this.currentUser = ZZ, ZZ ? await this.assertedPersistence.setCurrentUser(ZZ) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(ZZ) {
            return this.operations = this.operations.then(ZZ, ZZ), this.operations
          }
          get assertedPersistence() {
            return WZ(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(ZZ) {
            ZZ && !this.frameworks.includes(ZZ) && (this.frameworks.push(ZZ), this.frameworks.sort(), this.clientVersion = nf(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var ZZ;
            const fZ = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (fZ["X-Firebase-gmpid"] = this.app.options.appId);
            const QZ = await (null === (ZZ = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ZZ ? void 0 : ZZ.getHeartbeatsHeader());
            QZ && (fZ["X-Firebase-Client"] = QZ);
            const aZ = await this._getAppCheckToken();
            return aZ && (fZ["X-Firebase-AppCheck"] = aZ), fZ
          }
          async _getAppCheckToken() {
            var ZZ;
            const fZ = await (null === (ZZ = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ZZ ? void 0 : ZZ.getToken());
            return (null === fZ || void 0 === fZ ? void 0 : fZ.error) && function(ZZ) {
              if (hZ.logLevel <= pZ.b.WARN) {
                for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
                hZ.warn(`Auth (${sZ.h}): ${ZZ}`, ...QZ)
              }
            }(`Error while retrieving App Check token: ${fZ.error}`), null === fZ || void 0 === fZ ? void 0 : fZ.token
          }
        }

        function Ef(ZZ) {
          return (0, aZ.U)(ZZ)
        }
        class tf {
          constructor(ZZ) {
            this.auth = ZZ, this.observer = null, this.addObserver = (0, aZ.B)((ZZ => this.observer = ZZ))
          }
          get next() {
            return WZ(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function Hf(ZZ, fZ) {
          const QZ = (0, sZ.C)(ZZ, "auth");
          if (QZ.isInitialized()) {
            const ZZ = QZ.getImmediate(),
              sZ = QZ.getOptions();
            if ((0, aZ.F)(sZ, null !== fZ && void 0 !== fZ ? fZ : {})) return ZZ;
            nZ(ZZ, "already-initialized")
          }
          return QZ.initialize({
            options: fZ
          })
        }

        function Pf(ZZ, fZ, QZ) {
          const aZ = Ef(ZZ);
          WZ(aZ._canInitEmulator, aZ, "emulator-config-failed"), WZ(/^https?:\/\//.test(fZ), aZ, "invalid-emulator-scheme");
          const sZ = !!(null === QZ || void 0 === QZ ? void 0 : QZ.disableWarnings),
            GZ = Uf(fZ),
            {
              host: pZ,
              port: yZ
            } = function(ZZ) {
              const fZ = Uf(ZZ),
                QZ = /(\/\/)?([^?#/]+)/.exec(ZZ.substr(fZ.length));
              if (!QZ) return {
                host: "",
                port: null
              };
              const aZ = QZ[2].split("@").pop() || "",
                sZ = /^(\[[^\]]+\])(:|$)/.exec(aZ);
              if (sZ) {
                const ZZ = sZ[1];
                return {
                  host: ZZ,
                  port: kf(aZ.substr(ZZ.length + 1))
                }
              } {
                const [ZZ, fZ] = aZ.split(":");
                return {
                  host: ZZ,
                  port: kf(fZ)
                }
              }
            }(fZ),
            rZ = null === yZ ? "" : `:${yZ}`;
          aZ.config.emulator = {
            url: `${GZ}//${pZ}${rZ}/`
          }, aZ.settings.appVerificationDisabledForTesting = !0, aZ.emulatorConfig = Object.freeze({
            host: pZ,
            port: yZ,
            protocol: GZ.replace(":", ""),
            options: Object.freeze({
              disableWarnings: sZ
            })
          }), sZ || function() {
            function ZZ() {
              const ZZ = document.createElement("p"),
                fZ = ZZ.style;
              ZZ.innerText = "Running in emulator mode. Do not use with production credentials.", fZ.position = "fixed", fZ.width = "100%", fZ.backgroundColor = "#ffffff", fZ.border = ".1em solid #000000", fZ.color = "#b50000", fZ.bottom = "0px", fZ.left = "0px", fZ.margin = "0px", fZ.zIndex = "10000", fZ.textAlign = "center", ZZ.classList.add("firebase-emulator-warning"), document.body.appendChild(ZZ)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", ZZ) : ZZ())
          }()
        }

        function Uf(ZZ) {
          const fZ = ZZ.indexOf(":");
          return fZ < 0 ? "" : ZZ.substr(0, fZ + 1)
        }

        function kf(ZZ) {
          if (!ZZ) return null;
          const fZ = Number(ZZ);
          return isNaN(fZ) ? null : fZ
        }
        class Vf {
          constructor(ZZ, fZ) {
            this.providerId = ZZ, this.signInMethod = fZ
          }
          toJSON() {
            return SZ("not implemented")
          }
          _getIdTokenResponse(ZZ) {
            return SZ("not implemented")
          }
          _linkToIdToken(ZZ, fZ) {
            return SZ("not implemented")
          }
          _getReauthenticationResolver(ZZ) {
            return SZ("not implemented")
          }
        }
        async function Df(ZZ, fZ) {
          return UZ(ZZ, "POST", "/v1/accounts:resetPassword", PZ(ZZ, fZ))
        }
        async function Yf(ZZ, fZ) {
          return UZ(ZZ, "POST", "/v1/accounts:update", fZ)
        }
        async function Of(ZZ, fZ) {
          return VZ(ZZ, "POST", "/v1/accounts:signInWithPassword", PZ(ZZ, fZ))
        }
        async function Ff(ZZ, fZ) {
          return UZ(ZZ, "POST", "/v1/accounts:sendOobCode", PZ(ZZ, fZ))
        }
        async function Tf(ZZ, fZ) {
          return Ff(ZZ, fZ)
        }
        async function Rf(ZZ, fZ) {
          return Ff(ZZ, fZ)
        }
        class mf extends Vf {
          constructor(ZZ, fZ, QZ) {
            let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", QZ), this._email = ZZ, this._password = fZ, this._tenantId = aZ
          }
          static _fromEmailAndPassword(ZZ, fZ) {
            return new mf(ZZ, fZ, "password")
          }
          static _fromEmailAndCode(ZZ, fZ) {
            return new mf(ZZ, fZ, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(ZZ) {
            const fZ = "string" === typeof ZZ ? JSON.parse(ZZ) : ZZ;
            if ((null === fZ || void 0 === fZ ? void 0 : fZ.email) && (null === fZ || void 0 === fZ ? void 0 : fZ.password)) {
              if ("password" === fZ.signInMethod) return this._fromEmailAndPassword(fZ.email, fZ.password);
              if ("emailLink" === fZ.signInMethod) return this._fromEmailAndCode(fZ.email, fZ.password, fZ.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(ZZ) {
            var fZ;
            switch (this.signInMethod) {
              case "password":
                const QZ = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (fZ = ZZ._getRecaptchaConfig()) || void 0 === fZ ? void 0 : fZ.emailPasswordEnabled) {
                  const fZ = await Mf(ZZ, QZ, "signInWithPassword");
                  return Of(ZZ, fZ)
                }
                return Of(ZZ, QZ).catch((async fZ => {
                  if ("auth/missing-recaptcha-token" === fZ.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const fZ = await Mf(ZZ, QZ, "signInWithPassword");
                    return Of(ZZ, fZ)
                  }
                  return Promise.reject(fZ)
                }));
              case "emailLink":
                return async function(ZZ, fZ) {
                  return VZ(ZZ, "POST", "/v1/accounts:signInWithEmailLink", PZ(ZZ, fZ))
                }(ZZ, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                nZ(ZZ, "internal-error")
            }
          }
          async _linkToIdToken(ZZ, fZ) {
            switch (this.signInMethod) {
              case "password":
                return Yf(ZZ, {
                  idToken: fZ,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(ZZ, fZ) {
                  return VZ(ZZ, "POST", "/v1/accounts:signInWithEmailLink", PZ(ZZ, fZ))
                }(ZZ, {
                  idToken: fZ,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                nZ(ZZ, "internal-error")
            }
          }
          _getReauthenticationResolver(ZZ) {
            return this._getIdTokenResponse(ZZ)
          }
        }
        async function lf(ZZ, fZ) {
          return VZ(ZZ, "POST", "/v1/accounts:signInWithIdp", PZ(ZZ, fZ))
        }
        class xf extends Vf {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(ZZ) {
            const fZ = new xf(ZZ.providerId, ZZ.signInMethod);
            return ZZ.idToken || ZZ.accessToken ? (ZZ.idToken && (fZ.idToken = ZZ.idToken), ZZ.accessToken && (fZ.accessToken = ZZ.accessToken), ZZ.nonce && !ZZ.pendingToken && (fZ.nonce = ZZ.nonce), ZZ.pendingToken && (fZ.pendingToken = ZZ.pendingToken)) : ZZ.oauthToken && ZZ.oauthTokenSecret ? (fZ.accessToken = ZZ.oauthToken, fZ.secret = ZZ.oauthTokenSecret) : nZ("argument-error"), fZ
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
          static fromJSON(ZZ) {
            const fZ = "string" === typeof ZZ ? JSON.parse(ZZ) : ZZ,
              {
                providerId: QZ,
                signInMethod: aZ
              } = fZ,
              sZ = GZ(fZ, ["providerId", "signInMethod"]);
            if (!QZ || !aZ) return null;
            const pZ = new xf(QZ, aZ);
            return pZ.idToken = sZ.idToken || void 0, pZ.accessToken = sZ.accessToken || void 0, pZ.secret = sZ.secret, pZ.nonce = sZ.nonce, pZ.pendingToken = sZ.pendingToken || null, pZ
          }
          _getIdTokenResponse(ZZ) {
            return lf(ZZ, this.buildRequest())
          }
          _linkToIdToken(ZZ, fZ) {
            const QZ = this.buildRequest();
            return QZ.idToken = fZ, lf(ZZ, QZ)
          }
          _getReauthenticationResolver(ZZ) {
            const fZ = this.buildRequest();
            return fZ.autoCreate = !1, lf(ZZ, fZ)
          }
          buildRequest() {
            const ZZ = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) ZZ.pendingToken = this.pendingToken;
            else {
              const fZ = {};
              this.idToken && (fZ.id_token = this.idToken), this.accessToken && (fZ.access_token = this.accessToken), this.secret && (fZ.oauth_token_secret = this.secret), fZ.providerId = this.providerId, this.nonce && !this.pendingToken && (fZ.nonce = this.nonce), ZZ.postBody = (0, aZ.pb)(fZ)
            }
            return ZZ
          }
        }
        const wf = {
          USER_NOT_FOUND: "user-not-found"
        };
        class jf extends Vf {
          constructor(ZZ) {
            super("phone", "phone"), this.params = ZZ
          }
          static _fromVerification(ZZ, fZ) {
            return new jf({
              verificationId: ZZ,
              verificationCode: fZ
            })
          }
          static _fromTokenResponse(ZZ, fZ) {
            return new jf({
              phoneNumber: ZZ,
              temporaryProof: fZ
            })
          }
          _getIdTokenResponse(ZZ) {
            return async function(ZZ, fZ) {
              return VZ(ZZ, "POST", "/v1/accounts:signInWithPhoneNumber", PZ(ZZ, fZ))
            }(ZZ, this._makeVerificationRequest())
          }
          _linkToIdToken(ZZ, fZ) {
            return async function(ZZ, fZ) {
              const QZ = await VZ(ZZ, "POST", "/v1/accounts:signInWithPhoneNumber", PZ(ZZ, fZ));
              if (QZ.temporaryProof) throw OZ(ZZ, "account-exists-with-different-credential", QZ);
              return QZ
            }(ZZ, Object.assign({
              idToken: fZ
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(ZZ) {
            return async function(ZZ, fZ) {
              return VZ(ZZ, "POST", "/v1/accounts:signInWithPhoneNumber", PZ(ZZ, Object.assign(Object.assign({}, fZ), {
                operation: "REAUTH"
              })), wf)
            }(ZZ, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: ZZ,
              phoneNumber: fZ,
              verificationId: QZ,
              verificationCode: aZ
            } = this.params;
            return ZZ && fZ ? {
              temporaryProof: ZZ,
              phoneNumber: fZ
            } : {
              sessionInfo: QZ,
              code: aZ
            }
          }
          toJSON() {
            const ZZ = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (ZZ.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (ZZ.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (ZZ.verificationCode = this.params.verificationCode), this.params.verificationId && (ZZ.verificationId = this.params.verificationId), ZZ
          }
          static fromJSON(ZZ) {
            "string" === typeof ZZ && (ZZ = JSON.parse(ZZ));
            const {
              verificationId: fZ,
              verificationCode: QZ,
              phoneNumber: aZ,
              temporaryProof: sZ
            } = ZZ;
            return QZ || fZ || aZ || sZ ? new jf({
              verificationId: fZ,
              verificationCode: QZ,
              phoneNumber: aZ,
              temporaryProof: sZ
            }) : null
          }
        }
        class Bf {
          constructor(ZZ) {
            var fZ, QZ, sZ, GZ, pZ, yZ;
            const rZ = (0, aZ.lb)((0, aZ.I)(ZZ)),
              NZ = null !== (fZ = rZ.apiKey) && void 0 !== fZ ? fZ : null,
              gZ = null !== (QZ = rZ.oobCode) && void 0 !== QZ ? QZ : null,
              IZ = function(ZZ) {
                switch (ZZ) {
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
              }(null !== (sZ = rZ.mode) && void 0 !== sZ ? sZ : null);
            WZ(NZ && gZ && IZ, "argument-error"), this.apiKey = NZ, this.operation = IZ, this.code = gZ, this.continueUrl = null !== (GZ = rZ.continueUrl) && void 0 !== GZ ? GZ : null, this.languageCode = null !== (pZ = rZ.languageCode) && void 0 !== pZ ? pZ : null, this.tenantId = null !== (yZ = rZ.tenantId) && void 0 !== yZ ? yZ : null
          }
          static parseLink(ZZ) {
            const fZ = function(ZZ) {
              const fZ = (0, aZ.lb)((0, aZ.I)(ZZ)).link,
                QZ = fZ ? (0, aZ.lb)((0, aZ.I)(fZ)).deep_link_id : null,
                sZ = (0, aZ.lb)((0, aZ.I)(ZZ)).deep_link_id;
              return (sZ ? (0, aZ.lb)((0, aZ.I)(sZ)).link : null) || sZ || QZ || fZ || ZZ
            }(ZZ);
            try {
              return new Bf(fZ)
            } catch (QZ) {
              return null
            }
          }
        }

        function ZQ(ZZ) {
          return Bf.parseLink(ZZ)
        }
        class fQ {
          constructor() {
            this.providerId = fQ.PROVIDER_ID
          }
          static credential(ZZ, fZ) {
            return mf._fromEmailAndPassword(ZZ, fZ)
          }
          static credentialWithLink(ZZ, fZ) {
            const QZ = Bf.parseLink(fZ);
            return WZ(QZ, "argument-error"), mf._fromEmailAndCode(ZZ, QZ.code, QZ.tenantId)
          }
        }
        fQ.PROVIDER_ID = "password", fQ.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", fQ.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class QQ {
          constructor(ZZ) {
            this.providerId = ZZ, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(ZZ) {
            this.defaultLanguageCode = ZZ
          }
          setCustomParameters(ZZ) {
            return this.customParameters = ZZ, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class aQ extends QQ {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(ZZ) {
            return this.scopes.includes(ZZ) || this.scopes.push(ZZ), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class sQ extends aQ {
          static credentialFromJSON(ZZ) {
            const fZ = "string" === typeof ZZ ? JSON.parse(ZZ) : ZZ;
            return WZ("providerId" in fZ && "signInMethod" in fZ, "argument-error"), xf._fromParams(fZ)
          }
          credential(ZZ) {
            return this._credential(Object.assign(Object.assign({}, ZZ), {
              nonce: ZZ.rawNonce
            }))
          }
          _credential(ZZ) {
            return WZ(ZZ.idToken || ZZ.accessToken, "argument-error"), xf._fromParams(Object.assign(Object.assign({}, ZZ), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(ZZ) {
            return sQ.oauthCredentialFromTaggedObject(ZZ)
          }
          static credentialFromError(ZZ) {
            return sQ.oauthCredentialFromTaggedObject(ZZ.customData || {})
          }
          static oauthCredentialFromTaggedObject(ZZ) {
            let {
              _tokenResponse: fZ
            } = ZZ;
            if (!fZ) return null;
            const {
              oauthIdToken: QZ,
              oauthAccessToken: aZ,
              oauthTokenSecret: sZ,
              pendingToken: GZ,
              nonce: pZ,
              providerId: yZ
            } = fZ;
            if (!aZ && !sZ && !QZ && !GZ) return null;
            if (!yZ) return null;
            try {
              return new sQ(yZ)._credential({
                idToken: QZ,
                accessToken: aZ,
                nonce: pZ,
                pendingToken: GZ
              })
            } catch (rZ) {
              return null
            }
          }
        }
        class GQ extends aQ {
          constructor() {
            super("facebook.com")
          }
          static credential(ZZ) {
            return xf._fromParams({
              providerId: GQ.PROVIDER_ID,
              signInMethod: GQ.FACEBOOK_SIGN_IN_METHOD,
              accessToken: ZZ
            })
          }
          static credentialFromResult(ZZ) {
            return GQ.credentialFromTaggedObject(ZZ)
          }
          static credentialFromError(ZZ) {
            return GQ.credentialFromTaggedObject(ZZ.customData || {})
          }
          static credentialFromTaggedObject(ZZ) {
            let {
              _tokenResponse: fZ
            } = ZZ;
            if (!fZ || !("oauthAccessToken" in fZ)) return null;
            if (!fZ.oauthAccessToken) return null;
            try {
              return GQ.credential(fZ.oauthAccessToken)
            } catch (QZ) {
              return null
            }
          }
        }
        GQ.FACEBOOK_SIGN_IN_METHOD = "facebook.com", GQ.PROVIDER_ID = "facebook.com";
        class pQ extends aQ {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(ZZ, fZ) {
            return xf._fromParams({
              providerId: pQ.PROVIDER_ID,
              signInMethod: pQ.GOOGLE_SIGN_IN_METHOD,
              idToken: ZZ,
              accessToken: fZ
            })
          }
          static credentialFromResult(ZZ) {
            return pQ.credentialFromTaggedObject(ZZ)
          }
          static credentialFromError(ZZ) {
            return pQ.credentialFromTaggedObject(ZZ.customData || {})
          }
          static credentialFromTaggedObject(ZZ) {
            let {
              _tokenResponse: fZ
            } = ZZ;
            if (!fZ) return null;
            const {
              oauthIdToken: QZ,
              oauthAccessToken: aZ
            } = fZ;
            if (!QZ && !aZ) return null;
            try {
              return pQ.credential(QZ, aZ)
            } catch (sZ) {
              return null
            }
          }
        }
        pQ.GOOGLE_SIGN_IN_METHOD = "google.com", pQ.PROVIDER_ID = "google.com";
        class yQ extends aQ {
          constructor() {
            super("github.com")
          }
          static credential(ZZ) {
            return xf._fromParams({
              providerId: yQ.PROVIDER_ID,
              signInMethod: yQ.GITHUB_SIGN_IN_METHOD,
              accessToken: ZZ
            })
          }
          static credentialFromResult(ZZ) {
            return yQ.credentialFromTaggedObject(ZZ)
          }
          static credentialFromError(ZZ) {
            return yQ.credentialFromTaggedObject(ZZ.customData || {})
          }
          static credentialFromTaggedObject(ZZ) {
            let {
              _tokenResponse: fZ
            } = ZZ;
            if (!fZ || !("oauthAccessToken" in fZ)) return null;
            if (!fZ.oauthAccessToken) return null;
            try {
              return yQ.credential(fZ.oauthAccessToken)
            } catch (QZ) {
              return null
            }
          }
        }
        yQ.GITHUB_SIGN_IN_METHOD = "github.com", yQ.PROVIDER_ID = "github.com";
        class rQ extends Vf {
          constructor(ZZ, fZ) {
            super(ZZ, ZZ), this.pendingToken = fZ
          }
          _getIdTokenResponse(ZZ) {
            return lf(ZZ, this.buildRequest())
          }
          _linkToIdToken(ZZ, fZ) {
            const QZ = this.buildRequest();
            return QZ.idToken = fZ, lf(ZZ, QZ)
          }
          _getReauthenticationResolver(ZZ) {
            const fZ = this.buildRequest();
            return fZ.autoCreate = !1, lf(ZZ, fZ)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(ZZ) {
            const fZ = "string" === typeof ZZ ? JSON.parse(ZZ) : ZZ,
              {
                providerId: QZ,
                signInMethod: aZ,
                pendingToken: sZ
              } = fZ;
            return QZ && aZ && sZ && QZ === aZ ? new rQ(QZ, sZ) : null
          }
          static _create(ZZ, fZ) {
            return new rQ(ZZ, fZ)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class NQ extends QQ {
          constructor(ZZ) {
            WZ(ZZ.startsWith("saml."), "argument-error"), super(ZZ)
          }
          static credentialFromResult(ZZ) {
            return NQ.samlCredentialFromTaggedObject(ZZ)
          }
          static credentialFromError(ZZ) {
            return NQ.samlCredentialFromTaggedObject(ZZ.customData || {})
          }
          static credentialFromJSON(ZZ) {
            const fZ = rQ.fromJSON(ZZ);
            return WZ(fZ, "argument-error"), fZ
          }
          static samlCredentialFromTaggedObject(ZZ) {
            let {
              _tokenResponse: fZ
            } = ZZ;
            if (!fZ) return null;
            const {
              pendingToken: QZ,
              providerId: aZ
            } = fZ;
            if (!QZ || !aZ) return null;
            try {
              return rQ._create(aZ, QZ)
            } catch (sZ) {
              return null
            }
          }
        }
        class gQ extends aQ {
          constructor() {
            super("twitter.com")
          }
          static credential(ZZ, fZ) {
            return xf._fromParams({
              providerId: gQ.PROVIDER_ID,
              signInMethod: gQ.TWITTER_SIGN_IN_METHOD,
              oauthToken: ZZ,
              oauthTokenSecret: fZ
            })
          }
          static credentialFromResult(ZZ) {
            return gQ.credentialFromTaggedObject(ZZ)
          }
          static credentialFromError(ZZ) {
            return gQ.credentialFromTaggedObject(ZZ.customData || {})
          }
          static credentialFromTaggedObject(ZZ) {
            let {
              _tokenResponse: fZ
            } = ZZ;
            if (!fZ) return null;
            const {
              oauthAccessToken: QZ,
              oauthTokenSecret: aZ
            } = fZ;
            if (!QZ || !aZ) return null;
            try {
              return gQ.credential(QZ, aZ)
            } catch (sZ) {
              return null
            }
          }
        }
        async function IQ(ZZ, fZ) {
          return VZ(ZZ, "POST", "/v1/accounts:signUp", PZ(ZZ, fZ))
        }
        gQ.TWITTER_SIGN_IN_METHOD = "twitter.com", gQ.PROVIDER_ID = "twitter.com";
        class CQ {
          constructor(ZZ) {
            this.user = ZZ.user, this.providerId = ZZ.providerId, this._tokenResponse = ZZ._tokenResponse, this.operationType = ZZ.operationType
          }
          static async _fromIdTokenResponse(ZZ, fZ, QZ) {
            let aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const sZ = await af._fromIdTokenResponse(ZZ, QZ, aZ),
              GZ = KQ(QZ);
            return new CQ({
              user: sZ,
              providerId: GZ,
              _tokenResponse: QZ,
              operationType: fZ
            })
          }
          static async _forOperation(ZZ, fZ, QZ) {
            await ZZ._updateTokensIfNecessary(QZ, !0);
            const aZ = KQ(QZ);
            return new CQ({
              user: ZZ,
              providerId: aZ,
              _tokenResponse: QZ,
              operationType: fZ
            })
          }
        }

        function KQ(ZZ) {
          return ZZ.providerId ? ZZ.providerId : "phoneNumber" in ZZ ? "phone" : null
        }
        async function vQ(ZZ) {
          var fZ;
          const QZ = Ef(ZZ);
          if (await QZ._initializationPromise, null === (fZ = QZ.currentUser) || void 0 === fZ ? void 0 : fZ.isAnonymous) return new CQ({
            user: QZ.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const aZ = await IQ(QZ, {
              returnSecureToken: !0
            }),
            sZ = await CQ._fromIdTokenResponse(QZ, "signIn", aZ, !0);
          return await QZ._updateCurrentUser(sZ.user), sZ
        }
        class uQ extends aZ.k {
          constructor(ZZ, fZ, QZ, aZ) {
            var sZ;
            super(fZ.code, fZ.message), this.operationType = QZ, this.user = aZ, Object.setPrototypeOf(this, uQ.prototype), this.customData = {
              appName: ZZ.name,
              tenantId: null !== (sZ = ZZ.tenantId) && void 0 !== sZ ? sZ : void 0,
              _serverResponse: fZ.customData._serverResponse,
              operationType: QZ
            }
          }
          static _fromErrorAndOperation(ZZ, fZ, QZ, aZ) {
            return new uQ(ZZ, fZ, QZ, aZ)
          }
        }

        function qQ(ZZ, fZ, QZ, aZ) {
          return ("reauthenticate" === fZ ? QZ._getReauthenticationResolver(ZZ) : QZ._getIdTokenResponse(ZZ)).catch((QZ => {
            if ("auth/multi-factor-auth-required" === QZ.code) throw uQ._fromErrorAndOperation(ZZ, QZ, fZ, aZ);
            throw QZ
          }))
        }

        function zQ(ZZ) {
          return new Set(ZZ.map((ZZ => {
            let {
              providerId: fZ
            } = ZZ;
            return fZ
          })).filter((ZZ => !!ZZ)))
        }
        async function hQ(ZZ, fZ) {
          const QZ = (0, aZ.U)(ZZ);
          await nQ(!0, QZ, fZ);
          const {
            providerUserInfo: sZ
          } = await async function(ZZ, fZ) {
            return UZ(ZZ, "POST", "/v1/accounts:update", fZ)
          }(QZ.auth, {
            idToken: await QZ.getIdToken(),
            deleteProvider: [fZ]
          }), GZ = zQ(sZ || []);
          return QZ.providerData = QZ.providerData.filter((ZZ => GZ.has(ZZ.providerId))), GZ.has("phone") || (QZ.phoneNumber = null), await QZ.auth._persistUserIfCurrent(QZ), QZ
        }
        async function oQ(ZZ, fZ) {
          let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const aZ = await xZ(ZZ, fZ._linkToIdToken(ZZ.auth, await ZZ.getIdToken()), QZ);
          return CQ._forOperation(ZZ, "link", aZ)
        }
        async function nQ(ZZ, fZ, QZ) {
          await BZ(fZ);
          const aZ = !1 === ZZ ? "provider-already-linked" : "no-such-provider";
          WZ(zQ(fZ.providerData).has(QZ) === ZZ, fZ.auth, aZ)
        }
        async function JQ(ZZ, fZ) {
          let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: aZ
          } = ZZ, sZ = "reauthenticate";
          try {
            const GZ = await xZ(ZZ, qQ(aZ, sZ, fZ, ZZ), QZ);
            WZ(GZ.idToken, aZ, "internal-error");
            const pZ = lZ(GZ.idToken);
            WZ(pZ, aZ, "internal-error");
            const {
              sub: yZ
            } = pZ;
            return WZ(ZZ.uid === yZ, aZ, "user-mismatch"), CQ._forOperation(ZZ, sZ, GZ)
          } catch (GZ) {
            throw "auth/user-not-found" === (null === GZ || void 0 === GZ ? void 0 : GZ.code) && nZ(aZ, "user-mismatch"), GZ
          }
        }
        async function cQ(ZZ, fZ) {
          let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const aZ = "signIn",
            sZ = await qQ(ZZ, aZ, fZ),
            GZ = await CQ._fromIdTokenResponse(ZZ, aZ, sZ);
          return QZ || await ZZ._updateCurrentUser(GZ.user), GZ
        }
        async function bQ(ZZ, fZ) {
          return cQ(Ef(ZZ), fZ)
        }
        async function AQ(ZZ, fZ) {
          const QZ = (0, aZ.U)(ZZ);
          return await nQ(!1, QZ, fZ.providerId), oQ(QZ, fZ)
        }
        async function WQ(ZZ, fZ) {
          return JQ((0, aZ.U)(ZZ), fZ)
        }
        async function SQ(ZZ, fZ) {
          const QZ = Ef(ZZ),
            aZ = await async function(ZZ, fZ) {
              return VZ(ZZ, "POST", "/v1/accounts:signInWithCustomToken", PZ(ZZ, fZ))
            }(QZ, {
              token: fZ,
              returnSecureToken: !0
            }), sZ = await CQ._fromIdTokenResponse(QZ, "signIn", aZ);
          return await QZ._updateCurrentUser(sZ.user), sZ
        }
        class LQ {
          constructor(ZZ, fZ) {
            this.factorId = ZZ, this.uid = fZ.mfaEnrollmentId, this.enrollmentTime = new Date(fZ.enrolledAt).toUTCString(), this.displayName = fZ.displayName
          }
          static _fromServerResponse(ZZ, fZ) {
            return "phoneInfo" in fZ ? eQ._fromServerResponse(ZZ, fZ) : "totpInfo" in fZ ? MQ._fromServerResponse(ZZ, fZ) : nZ(ZZ, "internal-error")
          }
        }
        class eQ extends LQ {
          constructor(ZZ) {
            super("phone", ZZ), this.phoneNumber = ZZ.phoneInfo
          }
          static _fromServerResponse(ZZ, fZ) {
            return new eQ(fZ)
          }
        }
        class MQ extends LQ {
          constructor(ZZ) {
            super("totp", ZZ)
          }
          static _fromServerResponse(ZZ, fZ) {
            return new MQ(fZ)
          }
        }

        function XQ(ZZ, fZ, QZ) {
          var aZ;
          WZ((null === (aZ = QZ.url) || void 0 === aZ ? void 0 : aZ.length) > 0, ZZ, "invalid-continue-uri"), WZ("undefined" === typeof QZ.dynamicLinkDomain || QZ.dynamicLinkDomain.length > 0, ZZ, "invalid-dynamic-link-domain"), fZ.continueUrl = QZ.url, fZ.dynamicLinkDomain = QZ.dynamicLinkDomain, fZ.canHandleCodeInApp = QZ.handleCodeInApp, QZ.iOS && (WZ(QZ.iOS.bundleId.length > 0, ZZ, "missing-ios-bundle-id"), fZ.iOSBundleId = QZ.iOS.bundleId), QZ.android && (WZ(QZ.android.packageName.length > 0, ZZ, "missing-android-pkg-name"), fZ.androidInstallApp = QZ.android.installApp, fZ.androidMinimumVersionCode = QZ.android.minimumVersion, fZ.androidPackageName = QZ.android.packageName)
        }
        async function dQ(ZZ, fZ, QZ) {
          var aZ;
          const sZ = Ef(ZZ),
            GZ = {
              requestType: "PASSWORD_RESET",
              email: fZ,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (aZ = sZ._getRecaptchaConfig()) || void 0 === aZ ? void 0 : aZ.emailPasswordEnabled) {
            const ZZ = await Mf(sZ, GZ, "getOobCode", !0);
            QZ && XQ(sZ, ZZ, QZ), await Tf(sZ, ZZ)
          } else QZ && XQ(sZ, GZ, QZ), await Tf(sZ, GZ).catch((async ZZ => {
            if ("auth/missing-recaptcha-token" !== ZZ.code) return Promise.reject(ZZ);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const ZZ = await Mf(sZ, GZ, "getOobCode", !0);
              QZ && XQ(sZ, ZZ, QZ), await Tf(sZ, ZZ)
            }
          }))
        }
        async function EQ(ZZ, fZ, QZ) {
          await Df((0, aZ.U)(ZZ), {
            oobCode: fZ,
            newPassword: QZ
          })
        }
        async function tQ(ZZ, fZ) {
          await async function(ZZ, fZ) {
            return UZ(ZZ, "POST", "/v1/accounts:update", PZ(ZZ, fZ))
          }((0, aZ.U)(ZZ), {
            oobCode: fZ
          })
        }
        async function iQ(ZZ, fZ) {
          const QZ = (0, aZ.U)(ZZ),
            sZ = await Df(QZ, {
              oobCode: fZ
            }),
            GZ = sZ.requestType;
          switch (WZ(GZ, QZ, "internal-error"), GZ) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              WZ(sZ.newEmail, QZ, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              WZ(sZ.mfaInfo, QZ, "internal-error");
            default:
              WZ(sZ.email, QZ, "internal-error")
          }
          let pZ = null;
          return sZ.mfaInfo && (pZ = LQ._fromServerResponse(Ef(QZ), sZ.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === sZ.requestType ? sZ.newEmail : sZ.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === sZ.requestType ? sZ.email : sZ.newEmail) || null,
              multiFactorInfo: pZ
            },
            operation: GZ
          }
        }
        async function HQ(ZZ, fZ) {
          const {
            data: QZ
          } = await iQ((0, aZ.U)(ZZ), fZ);
          return QZ.email
        }
        async function PQ(ZZ, fZ, QZ) {
          var aZ;
          const sZ = Ef(ZZ),
            GZ = {
              returnSecureToken: !0,
              email: fZ,
              password: QZ,
              clientType: "CLIENT_TYPE_WEB"
            };
          let pZ;
          if (null === (aZ = sZ._getRecaptchaConfig()) || void 0 === aZ ? void 0 : aZ.emailPasswordEnabled) {
            const ZZ = await Mf(sZ, GZ, "signUpPassword");
            pZ = IQ(sZ, ZZ)
          } else pZ = IQ(sZ, GZ).catch((async ZZ => {
            if ("auth/missing-recaptcha-token" === ZZ.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const ZZ = await Mf(sZ, GZ, "signUpPassword");
              return IQ(sZ, ZZ)
            }
            return Promise.reject(ZZ)
          }));
          const yZ = await pZ.catch((ZZ => Promise.reject(ZZ))),
            rZ = await CQ._fromIdTokenResponse(sZ, "signIn", yZ);
          return await sZ._updateCurrentUser(rZ.user), rZ
        }

        function UQ(ZZ, fZ, QZ) {
          return bQ((0, aZ.U)(ZZ), fQ.credential(fZ, QZ))
        }
        async function kQ(ZZ, fZ, QZ) {
          var aZ;
          const sZ = Ef(ZZ),
            GZ = {
              requestType: "EMAIL_SIGNIN",
              email: fZ,
              clientType: "CLIENT_TYPE_WEB"
            };

          function pZ(ZZ, fZ) {
            WZ(fZ.handleCodeInApp, sZ, "argument-error"), fZ && XQ(sZ, ZZ, fZ)
          }
          if (null === (aZ = sZ._getRecaptchaConfig()) || void 0 === aZ ? void 0 : aZ.emailPasswordEnabled) {
            const ZZ = await Mf(sZ, GZ, "getOobCode", !0);
            pZ(ZZ, QZ), await Rf(sZ, ZZ)
          } else pZ(GZ, QZ), await Rf(sZ, GZ).catch((async ZZ => {
            if ("auth/missing-recaptcha-token" !== ZZ.code) return Promise.reject(ZZ);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const ZZ = await Mf(sZ, GZ, "getOobCode", !0);
              pZ(ZZ, QZ), await Rf(sZ, ZZ)
            }
          }))
        }

        function VQ(ZZ, fZ) {
          const QZ = Bf.parseLink(fZ);
          return "EMAIL_SIGNIN" === (null === QZ || void 0 === QZ ? void 0 : QZ.operation)
        }
        async function DQ(ZZ, fZ, QZ) {
          const sZ = (0, aZ.U)(ZZ),
            GZ = fQ.credentialWithLink(fZ, QZ || eZ());
          return WZ(GZ._tenantId === (sZ.tenantId || null), sZ, "tenant-id-mismatch"), bQ(sZ, GZ)
        }
        async function YQ(ZZ, fZ) {
          const QZ = {
              identifier: fZ,
              continueUri: MZ() ? eZ() : "http://localhost"
            },
            {
              signinMethods: sZ
            } = await async function(ZZ, fZ) {
              return UZ(ZZ, "POST", "/v1/accounts:createAuthUri", PZ(ZZ, fZ))
            }((0, aZ.U)(ZZ), QZ);
          return sZ || []
        }
        async function OQ(ZZ, fZ) {
          const QZ = (0, aZ.U)(ZZ),
            sZ = {
              requestType: "VERIFY_EMAIL",
              idToken: await ZZ.getIdToken()
            };
          fZ && XQ(QZ.auth, sZ, fZ);
          const {
            email: GZ
          } = await async function(ZZ, fZ) {
            return Ff(ZZ, fZ)
          }(QZ.auth, sZ);
          GZ !== ZZ.email && await ZZ.reload()
        }
        async function FQ(ZZ, fZ, QZ) {
          const sZ = (0, aZ.U)(ZZ),
            GZ = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await ZZ.getIdToken(),
              newEmail: fZ
            };
          QZ && XQ(sZ.auth, GZ, QZ);
          const {
            email: pZ
          } = await async function(ZZ, fZ) {
            return Ff(ZZ, fZ)
          }(sZ.auth, GZ);
          pZ !== ZZ.email && await ZZ.reload()
        }
        async function TQ(ZZ, fZ) {
          let {
            displayName: QZ,
            photoURL: sZ
          } = fZ;
          if (void 0 === QZ && void 0 === sZ) return;
          const GZ = (0, aZ.U)(ZZ),
            pZ = {
              idToken: await GZ.getIdToken(),
              displayName: QZ,
              photoUrl: sZ,
              returnSecureToken: !0
            },
            yZ = await xZ(GZ, async function(ZZ, fZ) {
              return UZ(ZZ, "POST", "/v1/accounts:update", fZ)
            }(GZ.auth, pZ));
          GZ.displayName = yZ.displayName || null, GZ.photoURL = yZ.photoUrl || null;
          const rZ = GZ.providerData.find((ZZ => {
            let {
              providerId: fZ
            } = ZZ;
            return "password" === fZ
          }));
          rZ && (rZ.displayName = GZ.displayName, rZ.photoURL = GZ.photoURL), await GZ._updateTokensIfNecessary(yZ)
        }

        function RQ(ZZ, fZ) {
          return lQ((0, aZ.U)(ZZ), fZ, null)
        }

        function mQ(ZZ, fZ) {
          return lQ((0, aZ.U)(ZZ), null, fZ)
        }
        async function lQ(ZZ, fZ, QZ) {
          const {
            auth: aZ
          } = ZZ, sZ = {
            idToken: await ZZ.getIdToken(),
            returnSecureToken: !0
          };
          fZ && (sZ.email = fZ), QZ && (sZ.password = QZ);
          const GZ = await xZ(ZZ, Yf(aZ, sZ));
          await ZZ._updateTokensIfNecessary(GZ, !0)
        }
        class xQ {
          constructor(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = ZZ, this.providerId = fZ, this.profile = QZ
          }
        }
        class wQ extends xQ {
          constructor(ZZ, fZ, QZ, aZ) {
            super(ZZ, fZ, QZ), this.username = aZ
          }
        }
        class jQ extends xQ {
          constructor(ZZ, fZ) {
            super(ZZ, "facebook.com", fZ)
          }
        }
        class BQ extends wQ {
          constructor(ZZ, fZ) {
            super(ZZ, "github.com", fZ, "string" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.login) ? null === fZ || void 0 === fZ ? void 0 : fZ.login : null)
          }
        }
        class Za extends xQ {
          constructor(ZZ, fZ) {
            super(ZZ, "google.com", fZ)
          }
        }
        class fa extends wQ {
          constructor(ZZ, fZ, QZ) {
            super(ZZ, "twitter.com", fZ, QZ)
          }
        }

        function Qa(ZZ) {
          const {
            user: fZ,
            _tokenResponse: QZ
          } = ZZ;
          return fZ.isAnonymous && !QZ ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(ZZ) {
            var fZ, QZ;
            if (!ZZ) return null;
            const {
              providerId: aZ
            } = ZZ, sZ = ZZ.rawUserInfo ? JSON.parse(ZZ.rawUserInfo) : {}, GZ = ZZ.isNewUser || "identitytoolkit#SignupNewUserResponse" === ZZ.kind;
            if (!aZ && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.idToken)) {
              const aZ = null === (QZ = null === (fZ = lZ(ZZ.idToken)) || void 0 === fZ ? void 0 : fZ.firebase) || void 0 === QZ ? void 0 : QZ.sign_in_provider;
              if (aZ) return new xQ(GZ, "anonymous" !== aZ && "custom" !== aZ ? aZ : null)
            }
            if (!aZ) return null;
            switch (aZ) {
              case "facebook.com":
                return new jQ(GZ, sZ);
              case "github.com":
                return new BQ(GZ, sZ);
              case "google.com":
                return new Za(GZ, sZ);
              case "twitter.com":
                return new fa(GZ, sZ, ZZ.screenName || null);
              case "custom":
              case "anonymous":
                return new xQ(GZ, null);
              default:
                return new xQ(GZ, aZ, sZ)
            }
          }(QZ)
        }

        function aa(ZZ, fZ) {
          return (0, aZ.U)(ZZ).setPersistence(fZ)
        }

        function sa(ZZ) {
          return Ef(ZZ).initializeRecaptchaConfig()
        }

        function Ga(ZZ, fZ, QZ, sZ) {
          return (0, aZ.U)(ZZ).onIdTokenChanged(fZ, QZ, sZ)
        }

        function pa(ZZ, fZ, QZ) {
          return (0, aZ.U)(ZZ).beforeAuthStateChanged(fZ, QZ)
        }

        function ya(ZZ, fZ, QZ, sZ) {
          return (0, aZ.U)(ZZ).onAuthStateChanged(fZ, QZ, sZ)
        }

        function ra(ZZ) {
          (0, aZ.U)(ZZ).useDeviceLanguage()
        }

        function Na(ZZ, fZ) {
          return (0, aZ.U)(ZZ).updateCurrentUser(fZ)
        }

        function ga(ZZ) {
          return (0, aZ.U)(ZZ).signOut()
        }
        async function Ia(ZZ) {
          return (0, aZ.U)(ZZ).delete()
        }
        class Ca {
          constructor(ZZ, fZ, QZ) {
            this.type = ZZ, this.credential = fZ, this.auth = QZ
          }
          static _fromIdtoken(ZZ, fZ) {
            return new Ca("enroll", ZZ, fZ)
          }
          static _fromMfaPendingCredential(ZZ) {
            return new Ca("signin", ZZ)
          }
          toJSON() {
            const ZZ = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [ZZ]: this.credential
              }
            }
          }
          static fromJSON(ZZ) {
            var fZ, QZ;
            if (null === ZZ || void 0 === ZZ ? void 0 : ZZ.multiFactorSession) {
              if (null === (fZ = ZZ.multiFactorSession) || void 0 === fZ ? void 0 : fZ.pendingCredential) return Ca._fromMfaPendingCredential(ZZ.multiFactorSession.pendingCredential);
              if (null === (QZ = ZZ.multiFactorSession) || void 0 === QZ ? void 0 : QZ.idToken) return Ca._fromIdtoken(ZZ.multiFactorSession.idToken)
            }
            return null
          }
        }
        class Ka {
          constructor(ZZ, fZ, QZ) {
            this.session = ZZ, this.hints = fZ, this.signInResolver = QZ
          }
          static _fromError(ZZ, fZ) {
            const QZ = Ef(ZZ),
              aZ = fZ.customData._serverResponse,
              sZ = (aZ.mfaInfo || []).map((ZZ => LQ._fromServerResponse(QZ, ZZ)));
            WZ(aZ.mfaPendingCredential, QZ, "internal-error");
            const GZ = Ca._fromMfaPendingCredential(aZ.mfaPendingCredential);
            return new Ka(GZ, sZ, (async ZZ => {
              const sZ = await ZZ._process(QZ, GZ);
              delete aZ.mfaInfo, delete aZ.mfaPendingCredential;
              const pZ = Object.assign(Object.assign({}, aZ), {
                idToken: sZ.idToken,
                refreshToken: sZ.refreshToken
              });
              switch (fZ.operationType) {
                case "signIn":
                  const ZZ = await CQ._fromIdTokenResponse(QZ, fZ.operationType, pZ);
                  return await QZ._updateCurrentUser(ZZ.user), ZZ;
                case "reauthenticate":
                  return WZ(fZ.user, QZ, "internal-error"), CQ._forOperation(fZ.user, fZ.operationType, pZ);
                default:
                  nZ(QZ, "internal-error")
              }
            }))
          }
          async resolveSignIn(ZZ) {
            const fZ = ZZ;
            return this.signInResolver(fZ)
          }
        }

        function va(ZZ, fZ) {
          var QZ;
          const sZ = (0, aZ.U)(ZZ),
            GZ = fZ;
          return WZ(fZ.customData.operationType, sZ, "argument-error"), WZ(null === (QZ = GZ.customData._serverResponse) || void 0 === QZ ? void 0 : QZ.mfaPendingCredential, sZ, "argument-error"), Ka._fromError(sZ, GZ)
        }
        class ua {
          constructor(ZZ) {
            this.user = ZZ, this.enrolledFactors = [], ZZ._onReload((fZ => {
              fZ.mfaInfo && (this.enrolledFactors = fZ.mfaInfo.map((fZ => LQ._fromServerResponse(ZZ.auth, fZ))))
            }))
          }
          static _fromUser(ZZ) {
            return new ua(ZZ)
          }
          async getSession() {
            return Ca._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(ZZ, fZ) {
            const QZ = ZZ,
              aZ = await this.getSession(),
              sZ = await xZ(this.user, QZ._process(this.user.auth, aZ, fZ));
            return await this.user._updateTokensIfNecessary(sZ), this.user.reload()
          }
          async unenroll(ZZ) {
            const fZ = "string" === typeof ZZ ? ZZ : ZZ.uid,
              QZ = await this.user.getIdToken();
            try {
              const ZZ = await xZ(this.user, (aZ = this.user.auth, sZ = {
                idToken: QZ,
                mfaEnrollmentId: fZ
              }, UZ(aZ, "POST", "/v2/accounts/mfaEnrollment:withdraw", PZ(aZ, sZ))));
              this.enrolledFactors = this.enrolledFactors.filter((ZZ => {
                let {
                  uid: QZ
                } = ZZ;
                return QZ !== fZ
              })), await this.user._updateTokensIfNecessary(ZZ), await this.user.reload()
            } catch (GZ) {
              throw GZ
            }
            var aZ, sZ
          }
        }
        const qa = new WeakMap;

        function za(ZZ) {
          const fZ = (0, aZ.U)(ZZ);
          return qa.has(fZ) || qa.set(fZ, ua._fromUser(fZ)), qa.get(fZ)
        }
        const ha = "__sak";
        class oa {
          constructor(ZZ, fZ) {
            this.storageRetriever = ZZ, this.type = fZ
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(ha, "1"), this.storage.removeItem(ha), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (ZZ) {
              return Promise.resolve(!1)
            }
          }
          _set(ZZ, fZ) {
            return this.storage.setItem(ZZ, JSON.stringify(fZ)), Promise.resolve()
          }
          _get(ZZ) {
            const fZ = this.storage.getItem(ZZ);
            return Promise.resolve(fZ ? JSON.parse(fZ) : null)
          }
          _remove(ZZ) {
            return this.storage.removeItem(ZZ), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class na extends oa {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (ZZ, fZ) => this.onStorageEvent(ZZ, fZ), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const ZZ = (0, aZ.X)();
              return Cf(ZZ) || hf(ZZ)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (ZZ) {
                return !1
              }
            }(), this.fallbackToPolling = of(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(ZZ) {
            for (const fZ of Object.keys(this.listeners)) {
              const QZ = this.storage.getItem(fZ),
                aZ = this.localCache[fZ];
              QZ !== aZ && ZZ(fZ, aZ, QZ)
            }
          }
          onStorageEvent(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!ZZ.key) return void this.forAllChangedKeys(((ZZ, fZ, QZ) => {
              this.notifyListeners(ZZ, QZ)
            }));
            const QZ = ZZ.key;
            if (fZ ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const aZ = this.storage.getItem(QZ);
              if (ZZ.newValue !== aZ) null !== ZZ.newValue ? this.storage.setItem(QZ, ZZ.newValue) : this.storage.removeItem(QZ);
              else if (this.localCache[QZ] === ZZ.newValue && !fZ) return
            }
            const sZ = () => {
                const ZZ = this.storage.getItem(QZ);
                (fZ || this.localCache[QZ] !== ZZ) && this.notifyListeners(QZ, ZZ)
              },
              GZ = this.storage.getItem(QZ);
            (0, aZ.db)() && 10 === document.documentMode && GZ !== ZZ.newValue && ZZ.newValue !== ZZ.oldValue ? setTimeout(sZ, 10) : sZ()
          }
          notifyListeners(ZZ, fZ) {
            this.localCache[ZZ] = fZ;
            const QZ = this.listeners[ZZ];
            if (QZ)
              for (const aZ of Array.from(QZ)) aZ(fZ ? JSON.parse(fZ) : fZ)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((ZZ, fZ, QZ) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: ZZ,
                  oldValue: fZ,
                  newValue: QZ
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
          _addListener(ZZ, fZ) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[ZZ] || (this.listeners[ZZ] = new Set, this.localCache[ZZ] = this.storage.getItem(ZZ)), this.listeners[ZZ].add(fZ)
          }
          _removeListener(ZZ, fZ) {
            this.listeners[ZZ] && (this.listeners[ZZ].delete(fZ), 0 === this.listeners[ZZ].size && delete this.listeners[ZZ]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(ZZ, fZ) {
            await super._set(ZZ, fZ), this.localCache[ZZ] = JSON.stringify(fZ)
          }
          async _get(ZZ) {
            const fZ = await super._get(ZZ);
            return this.localCache[ZZ] = JSON.stringify(fZ), fZ
          }
          async _remove(ZZ) {
            await super._remove(ZZ), delete this.localCache[ZZ]
          }
        }
        na.type = "LOCAL";
        const Ja = na;
        class ca extends oa {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(ZZ, fZ) {}
          _removeListener(ZZ, fZ) {}
        }
        ca.type = "SESSION";
        const ba = ca;
        class Aa {
          constructor(ZZ) {
            this.eventTarget = ZZ, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(ZZ) {
            const fZ = this.receivers.find((fZ => fZ.isListeningto(ZZ)));
            if (fZ) return fZ;
            const QZ = new Aa(ZZ);
            return this.receivers.push(QZ), QZ
          }
          isListeningto(ZZ) {
            return this.eventTarget === ZZ
          }
          async handleEvent(ZZ) {
            const fZ = ZZ,
              {
                eventId: QZ,
                eventType: aZ,
                data: sZ
              } = fZ.data,
              GZ = this.handlersMap[aZ];
            if (!(null === GZ || void 0 === GZ ? void 0 : GZ.size)) return;
            fZ.ports[0].postMessage({
              status: "ack",
              eventId: QZ,
              eventType: aZ
            });
            const pZ = Array.from(GZ).map((async ZZ => ZZ(fZ.origin, sZ))),
              yZ = await
            function(ZZ) {
              return Promise.all(ZZ.map((async ZZ => {
                try {
                  return {
                    fulfilled: !0,
                    value: await ZZ
                  }
                } catch (fZ) {
                  return {
                    fulfilled: !1,
                    reason: fZ
                  }
                }
              })))
            }(pZ);
            fZ.ports[0].postMessage({
              status: "done",
              eventId: QZ,
              eventType: aZ,
              response: yZ
            })
          }
          _subscribe(ZZ, fZ) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[ZZ] || (this.handlersMap[ZZ] = new Set), this.handlersMap[ZZ].add(fZ)
          }
          _unsubscribe(ZZ, fZ) {
            this.handlersMap[ZZ] && fZ && this.handlersMap[ZZ].delete(fZ), fZ && 0 !== this.handlersMap[ZZ].size || delete this.handlersMap[ZZ], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function Wa() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            QZ = "";
          for (let aZ = 0; aZ < fZ; aZ++) QZ += Math.floor(10 * Math.random());
          return ZZ + QZ
        }
        Aa.receivers = [];
        class Sa {
          constructor(ZZ) {
            this.target = ZZ, this.handlers = new Set
          }
          removeMessageHandler(ZZ) {
            ZZ.messageChannel && (ZZ.messageChannel.port1.removeEventListener("message", ZZ.HC), ZZ.messageChannel.port1.close()), this.handlers.delete(ZZ)
          }
          async _send(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const aZ = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!aZ) throw new Error("connection_unavailable");
            let sZ, GZ;
            return new Promise(((pZ, yZ) => {
              const rZ = Wa("", 20);
              aZ.port1.start();
              const NZ = setTimeout((() => {
                yZ(new Error("unsupported_event"))
              }), QZ);
              GZ = {
                messageChannel: aZ,
                HC(ZZ) {
                  const fZ = ZZ;
                  if (fZ.data.eventId === rZ) switch (fZ.data.status) {
                    case "ack":
                      clearTimeout(NZ), sZ = setTimeout((() => {
                        yZ(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(sZ), pZ(fZ.data.response);
                      break;
                    default:
                      clearTimeout(NZ), clearTimeout(sZ), yZ(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(GZ), aZ.port1.addEventListener("message", GZ.HC), this.target.postMessage({
                eventType: ZZ,
                eventId: rZ,
                data: fZ
              }, [aZ.port2])
            })).finally((() => {
              GZ && this.removeMessageHandler(GZ)
            }))
          }
        }

        function La() {
          return window
        }

        function ea() {
          return "undefined" !== typeof La().WorkerGlobalScope && "function" === typeof La().importScripts
        }
        const Ma = "firebaseLocalStorageDb",
          Xa = "firebaseLocalStorage",
          da = "fbase_key";
        class Ea {
          constructor(ZZ) {
            this.request = ZZ
          }
          toPromise() {
            return new Promise(((ZZ, fZ) => {
              this.request.addEventListener("success", (() => {
                ZZ(this.request.result)
              })), this.request.addEventListener("error", (() => {
                fZ(this.request.error)
              }))
            }))
          }
        }

        function ta(ZZ, fZ) {
          return ZZ.transaction([Xa], fZ ? "readwrite" : "readonly").objectStore(Xa)
        }

        function ia() {
          const ZZ = indexedDB.open(Ma, 1);
          return new Promise(((fZ, QZ) => {
            ZZ.addEventListener("error", (() => {
              QZ(ZZ.error)
            })), ZZ.addEventListener("upgradeneeded", (() => {
              const fZ = ZZ.result;
              try {
                fZ.createObjectStore(Xa, {
                  keyPath: da
                })
              } catch (aZ) {
                QZ(aZ)
              }
            })), ZZ.addEventListener("success", (async () => {
              const QZ = ZZ.result;
              QZ.objectStoreNames.contains(Xa) ? fZ(QZ) : (QZ.close(), await
                function() {
                  const ZZ = indexedDB.deleteDatabase(Ma);
                  return new Ea(ZZ).toPromise()
                }(), fZ(await ia()))
            }))
          }))
        }
        async function Ha(ZZ, fZ, QZ) {
          const aZ = ta(ZZ, !0).put({
            [da]: fZ,
            value: QZ
          });
          return new Ea(aZ).toPromise()
        }

        function Pa(ZZ, fZ) {
          const QZ = ta(ZZ, !0).delete(fZ);
          return new Ea(QZ).toPromise()
        }
        class Ua {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await ia()), this.db
          }
          async _withRetries(ZZ) {
            let fZ = 0;
            for (;;) try {
              const fZ = await this._openDb();
              return await ZZ(fZ)
            } catch (QZ) {
              if (fZ++ > 3) throw QZ;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return ea() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Aa._getInstance(ea() ? self : null), this.receiver._subscribe("keyChanged", (async (ZZ, fZ) => ({
              keyProcessed: (await this._poll()).includes(fZ.key)
            }))), this.receiver._subscribe("ping", (async (ZZ, fZ) => ["keyChanged"]))
          }
          async initializeSender() {
            var ZZ, fZ;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (ZZ) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Sa(this.activeServiceWorker);
            const QZ = await this.sender._send("ping", {}, 800);
            QZ && (null === (ZZ = QZ[0]) || void 0 === ZZ ? void 0 : ZZ.fulfilled) && (null === (fZ = QZ[0]) || void 0 === fZ ? void 0 : fZ.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(ZZ) {
            if (this.sender && this.activeServiceWorker && function() {
                var ZZ;
                return (null === (ZZ = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === ZZ ? void 0 : ZZ.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: ZZ
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (fZ) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const ZZ = await ia();
              return await Ha(ZZ, ha, "1"), await Pa(ZZ, ha), !0
            } catch (ZZ) {}
            return !1
          }
          async _withPendingWrite(ZZ) {
            this.pendingWrites++;
            try {
              await ZZ()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(ZZ, fZ) {
            return this._withPendingWrite((async () => (await this._withRetries((QZ => Ha(QZ, ZZ, fZ))), this.localCache[ZZ] = fZ, this.notifyServiceWorker(ZZ))))
          }
          async _get(ZZ) {
            const fZ = await this._withRetries((fZ => async function(ZZ, fZ) {
              const QZ = ta(ZZ, !1).get(fZ),
                aZ = await new Ea(QZ).toPromise();
              return void 0 === aZ ? null : aZ.value
            }(fZ, ZZ)));
            return this.localCache[ZZ] = fZ, fZ
          }
          async _remove(ZZ) {
            return this._withPendingWrite((async () => (await this._withRetries((fZ => Pa(fZ, ZZ))), delete this.localCache[ZZ], this.notifyServiceWorker(ZZ))))
          }
          async _poll() {
            const ZZ = await this._withRetries((ZZ => {
              const fZ = ta(ZZ, !1).getAll();
              return new Ea(fZ).toPromise()
            }));
            if (!ZZ) return [];
            if (0 !== this.pendingWrites) return [];
            const fZ = [],
              QZ = new Set;
            for (const {
                fbase_key: aZ,
                value: sZ
              }
              of ZZ) QZ.add(aZ), JSON.stringify(this.localCache[aZ]) !== JSON.stringify(sZ) && (this.notifyListeners(aZ, sZ), fZ.push(aZ));
            for (const aZ of Object.keys(this.localCache)) this.localCache[aZ] && !QZ.has(aZ) && (this.notifyListeners(aZ, null), fZ.push(aZ));
            return fZ
          }
          notifyListeners(ZZ, fZ) {
            this.localCache[ZZ] = fZ;
            const QZ = this.listeners[ZZ];
            if (QZ)
              for (const aZ of Array.from(QZ)) aZ(fZ)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(ZZ, fZ) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[ZZ] || (this.listeners[ZZ] = new Set, this._get(ZZ)), this.listeners[ZZ].add(fZ)
          }
          _removeListener(ZZ, fZ) {
            this.listeners[ZZ] && (this.listeners[ZZ].delete(fZ), 0 === this.listeners[ZZ].size && delete this.listeners[ZZ]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Ua.type = "LOCAL";
        const ka = Ua;
        const Va = 1e12;
        class Da {
          constructor(ZZ) {
            this.auth = ZZ, this.counter = Va, this._widgets = new Map
          }
          render(ZZ, fZ) {
            const QZ = this.counter;
            return this._widgets.set(QZ, new Ya(ZZ, this.auth.name, fZ || {})), this.counter++, QZ
          }
          reset(ZZ) {
            var fZ;
            const QZ = ZZ || Va;
            null === (fZ = this._widgets.get(QZ)) || void 0 === fZ || fZ.delete(), this._widgets.delete(QZ)
          }
          getResponse(ZZ) {
            var fZ;
            const QZ = ZZ || Va;
            return (null === (fZ = this._widgets.get(QZ)) || void 0 === fZ ? void 0 : fZ.getResponse()) || ""
          }
          async execute(ZZ) {
            var fZ;
            const QZ = ZZ || Va;
            return null === (fZ = this._widgets.get(QZ)) || void 0 === fZ || fZ.execute(), ""
          }
        }
        class Ya {
          constructor(ZZ, fZ, QZ) {
            this.params = QZ, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const aZ = "string" === typeof ZZ ? document.getElementById(ZZ) : ZZ;
            WZ(aZ, "argument-error", {
              appName: fZ
            }), this.container = aZ, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(ZZ) {
                const fZ = [],
                  QZ = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let aZ = 0; aZ < ZZ; aZ++) fZ.push(QZ.charAt(Math.floor(Math.random() * QZ.length)));
                return fZ.join("")
              }(50);
              const {
                callback: ZZ,
                "expired-callback": fZ
              } = this.params;
              if (ZZ) try {
                ZZ(this.responseToken)
              } catch (QZ) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, fZ) try {
                  fZ()
                } catch (QZ) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Oa = Lf("rcb"),
          Fa = new dZ(3e4, 6e4);
        class Ta {
          constructor() {
            var ZZ;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (ZZ = La().grecaptcha) || void 0 === ZZ ? void 0 : ZZ.render)
          }
          load(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return WZ(function(ZZ) {
              return ZZ.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(ZZ)
            }(fZ), ZZ, "argument-error"), this.shouldResolveImmediately(fZ) && bf(La().grecaptcha) ? Promise.resolve(La().grecaptcha) : new Promise(((QZ, sZ) => {
              const GZ = La().setTimeout((() => {
                sZ(JZ(ZZ, "network-request-failed"))
              }), Fa.get());
              La()[Oa] = () => {
                La().clearTimeout(GZ), delete La()[Oa];
                const aZ = La().grecaptcha;
                if (!aZ || !bf(aZ)) return void sZ(JZ(ZZ, "internal-error"));
                const pZ = aZ.render;
                aZ.render = (ZZ, fZ) => {
                  const QZ = pZ(ZZ, fZ);
                  return this.counter++, QZ
                }, this.hostLanguage = fZ, QZ(aZ)
              };
              Sf(`https://www.google.com/recaptcha/api.js??${(0,aZ.pb)({onload:Oa,render:"explicit",hl:fZ})}`).catch((() => {
                clearTimeout(GZ), sZ(JZ(ZZ, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(ZZ) {
            var fZ;
            return !!(null === (fZ = La().grecaptcha) || void 0 === fZ ? void 0 : fZ.render) && (ZZ === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Ra {
          async load(ZZ) {
            return new Da(ZZ)
          }
          clearedOneInstance() {}
        }
        const ma = "recaptcha",
          la = {
            theme: "light",
            type: "image"
          };
        class xa {
          constructor(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, la),
              QZ = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = fZ, this.type = ma, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Ef(QZ), this.isInvisible = "invisible" === this.parameters.size, WZ("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const aZ = "string" === typeof ZZ ? document.getElementById(ZZ) : ZZ;
            WZ(aZ, this.auth, "argument-error"), this.container = aZ, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Ra : new Ta, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const ZZ = await this.render(),
              fZ = this.getAssertedRecaptcha(),
              QZ = fZ.getResponse(ZZ);
            return QZ || new Promise((QZ => {
              const aZ = ZZ => {
                ZZ && (this.tokenChangeListeners.delete(aZ), QZ(ZZ))
              };
              this.tokenChangeListeners.add(aZ), this.isInvisible && fZ.execute(ZZ)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (ZZ) {
              return Promise.reject(ZZ)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((ZZ => {
              throw this.renderPromise = null, ZZ
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((ZZ => {
              this.container.removeChild(ZZ)
            }))
          }
          validateStartingState() {
            WZ(!this.parameters.sitekey, this.auth, "argument-error"), WZ(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), WZ("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(ZZ) {
            return fZ => {
              if (this.tokenChangeListeners.forEach((ZZ => ZZ(fZ))), "function" === typeof ZZ) ZZ(fZ);
              else if ("string" === typeof ZZ) {
                const QZ = La()[ZZ];
                "function" === typeof QZ && QZ(fZ)
              }
            }
          }
          assertNotDestroyed() {
            WZ(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let ZZ = this.container;
              if (!this.isInvisible) {
                const fZ = document.createElement("div");
                ZZ.appendChild(fZ), ZZ = fZ
              }
              this.widgetId = this.getAssertedRecaptcha().render(ZZ, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            WZ(MZ() && !ea(), this.auth, "internal-error"), await
            function() {
              let ZZ = null;
              return new Promise((fZ => {
                "complete" !== document.readyState ? (ZZ = () => fZ(), window.addEventListener("load", ZZ)) : fZ()
              })).catch((fZ => {
                throw ZZ && window.removeEventListener("load", ZZ), fZ
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const ZZ = await async function(ZZ) {
              return (await UZ(ZZ, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            WZ(ZZ, this.auth, "internal-error"), this.parameters.sitekey = ZZ
          }
          getAssertedRecaptcha() {
            return WZ(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class wa {
          constructor(ZZ, fZ) {
            this.verificationId = ZZ, this.onConfirmation = fZ
          }
          confirm(ZZ) {
            const fZ = jf._fromVerification(this.verificationId, ZZ);
            return this.onConfirmation(fZ)
          }
        }
        async function ja(ZZ, fZ, QZ) {
          const sZ = Ef(ZZ),
            GZ = await fs(sZ, fZ, (0, aZ.U)(QZ));
          return new wa(GZ, (ZZ => bQ(sZ, ZZ)))
        }
        async function Ba(ZZ, fZ, QZ) {
          const sZ = (0, aZ.U)(ZZ);
          await nQ(!1, sZ, "phone");
          const GZ = await fs(sZ.auth, fZ, (0, aZ.U)(QZ));
          return new wa(GZ, (ZZ => AQ(sZ, ZZ)))
        }
        async function Zs(ZZ, fZ, QZ) {
          const sZ = (0, aZ.U)(ZZ),
            GZ = await fs(sZ.auth, fZ, (0, aZ.U)(QZ));
          return new wa(GZ, (ZZ => WQ(sZ, ZZ)))
        }
        async function fs(ZZ, fZ, QZ) {
          var aZ;
          const sZ = await QZ.verify();
          try {
            let GZ;
            if (WZ("string" === typeof sZ, ZZ, "argument-error"), WZ(QZ.type === ma, ZZ, "argument-error"), GZ = "string" === typeof fZ ? {
                phoneNumber: fZ
              } : fZ, "session" in GZ) {
              const fZ = GZ.session;
              if ("phoneNumber" in GZ) {
                WZ("enroll" === fZ.type, ZZ, "internal-error");
                const QZ = await
                function(ZZ, fZ) {
                  return UZ(ZZ, "POST", "/v2/accounts/mfaEnrollment:start", PZ(ZZ, fZ))
                }(ZZ, {
                  idToken: fZ.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: GZ.phoneNumber,
                    recaptchaToken: sZ
                  }
                });
                return QZ.phoneSessionInfo.sessionInfo
              } {
                WZ("signin" === fZ.type, ZZ, "internal-error");
                const QZ = (null === (aZ = GZ.multiFactorHint) || void 0 === aZ ? void 0 : aZ.uid) || GZ.multiFactorUid;
                WZ(QZ, ZZ, "missing-multi-factor-info");
                const pZ = await
                function(ZZ, fZ) {
                  return UZ(ZZ, "POST", "/v2/accounts/mfaSignIn:start", PZ(ZZ, fZ))
                }(ZZ, {
                  mfaPendingCredential: fZ.credential,
                  mfaEnrollmentId: QZ,
                  phoneSignInInfo: {
                    recaptchaToken: sZ
                  }
                });
                return pZ.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: fZ
              } = await async function(ZZ, fZ) {
                return UZ(ZZ, "POST", "/v1/accounts:sendVerificationCode", PZ(ZZ, fZ))
              }(ZZ, {
                phoneNumber: GZ.phoneNumber,
                recaptchaToken: sZ
              });
              return fZ
            }
          } finally {
            QZ._reset()
          }
        }
        async function Qs(ZZ, fZ) {
          await oQ((0, aZ.U)(ZZ), fZ)
        }
        class as {
          constructor(ZZ) {
            this.providerId = as.PROVIDER_ID, this.auth = Ef(ZZ)
          }
          verifyPhoneNumber(ZZ, fZ) {
            return fs(this.auth, ZZ, (0, aZ.U)(fZ))
          }
          static credential(ZZ, fZ) {
            return jf._fromVerification(ZZ, fZ)
          }
          static credentialFromResult(ZZ) {
            const fZ = ZZ;
            return as.credentialFromTaggedObject(fZ)
          }
          static credentialFromError(ZZ) {
            return as.credentialFromTaggedObject(ZZ.customData || {})
          }
          static credentialFromTaggedObject(ZZ) {
            let {
              _tokenResponse: fZ
            } = ZZ;
            if (!fZ) return null;
            const {
              phoneNumber: QZ,
              temporaryProof: aZ
            } = fZ;
            return QZ && aZ ? jf._fromTokenResponse(QZ, aZ) : null
          }
        }

        function ss(ZZ, fZ) {
          return fZ ? Gf(fZ) : (WZ(ZZ._popupRedirectResolver, ZZ, "argument-error"), ZZ._popupRedirectResolver)
        }
        as.PROVIDER_ID = "phone", as.PHONE_SIGN_IN_METHOD = "phone";
        class Gs extends Vf {
          constructor(ZZ) {
            super("custom", "custom"), this.params = ZZ
          }
          _getIdTokenResponse(ZZ) {
            return lf(ZZ, this._buildIdpRequest())
          }
          _linkToIdToken(ZZ, fZ) {
            return lf(ZZ, this._buildIdpRequest(fZ))
          }
          _getReauthenticationResolver(ZZ) {
            return lf(ZZ, this._buildIdpRequest())
          }
          _buildIdpRequest(ZZ) {
            const fZ = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return ZZ && (fZ.idToken = ZZ), fZ
          }
        }

        function ps(ZZ) {
          return cQ(ZZ.auth, new Gs(ZZ), ZZ.bypassAuthState)
        }

        function ys(ZZ) {
          const {
            auth: fZ,
            user: QZ
          } = ZZ;
          return WZ(QZ, fZ, "internal-error"), JQ(QZ, new Gs(ZZ), ZZ.bypassAuthState)
        }
        async function rs(ZZ) {
          const {
            auth: fZ,
            user: QZ
          } = ZZ;
          return WZ(QZ, fZ, "internal-error"), oQ(QZ, new Gs(ZZ), ZZ.bypassAuthState)
        }
        class Ns {
          constructor(ZZ, fZ, QZ, aZ) {
            let sZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = ZZ, this.resolver = QZ, this.user = aZ, this.bypassAuthState = sZ, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(fZ) ? fZ : [fZ]
          }
          execute() {
            return new Promise((async (ZZ, fZ) => {
              this.pendingPromise = {
                resolve: ZZ,
                reject: fZ
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (QZ) {
                this.reject(QZ)
              }
            }))
          }
          async onAuthEvent(ZZ) {
            const {
              urlResponse: fZ,
              sessionId: QZ,
              postBody: aZ,
              tenantId: sZ,
              error: GZ,
              type: pZ
            } = ZZ;
            if (GZ) return void this.reject(GZ);
            const yZ = {
              auth: this.auth,
              requestUri: fZ,
              sessionId: QZ,
              tenantId: sZ || void 0,
              postBody: aZ || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(pZ)(yZ))
            } catch (rZ) {
              this.reject(rZ)
            }
          }
          onError(ZZ) {
            this.reject(ZZ)
          }
          getIdpTask(ZZ) {
            switch (ZZ) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return ps;
              case "linkViaPopup":
              case "linkViaRedirect":
                return rs;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return ys;
              default:
                nZ(this.auth, "internal-error")
            }
          }
          resolve(ZZ) {
            LZ(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ZZ), this.unregisterAndCleanUp()
          }
          reject(ZZ) {
            LZ(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ZZ), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const gs = new dZ(2e3, 1e4);
        async function Is(ZZ, fZ, QZ) {
          const aZ = Ef(ZZ);
          bZ(ZZ, fZ, QQ);
          const sZ = ss(aZ, QZ);
          return new vs(aZ, "signInViaPopup", fZ, sZ).executeNotNull()
        }
        async function Cs(ZZ, fZ, QZ) {
          const sZ = (0, aZ.U)(ZZ);
          bZ(sZ.auth, fZ, QQ);
          const GZ = ss(sZ.auth, QZ);
          return new vs(sZ.auth, "reauthViaPopup", fZ, GZ, sZ).executeNotNull()
        }
        async function Ks(ZZ, fZ, QZ) {
          const sZ = (0, aZ.U)(ZZ);
          bZ(sZ.auth, fZ, QQ);
          const GZ = ss(sZ.auth, QZ);
          return new vs(sZ.auth, "linkViaPopup", fZ, GZ, sZ).executeNotNull()
        }
        class vs extends Ns {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            super(ZZ, fZ, aZ, sZ), this.provider = QZ, this.authWindow = null, this.pollId = null, vs.currentPopupAction && vs.currentPopupAction.cancel(), vs.currentPopupAction = this
          }
          async executeNotNull() {
            const ZZ = await this.execute();
            return WZ(ZZ, this.auth, "internal-error"), ZZ
          }
          async onExecution() {
            LZ(1 === this.filter.length, "Popup operations only handle one event");
            const ZZ = Wa();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], ZZ), this.authWindow.associatedEvent = ZZ, this.resolver._originValidation(this.auth).catch((ZZ => {
              this.reject(ZZ)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (ZZ => {
              ZZ || this.reject(JZ(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var ZZ;
            return (null === (ZZ = this.authWindow) || void 0 === ZZ ? void 0 : ZZ.associatedEvent) || null
          }
          cancel() {
            this.reject(JZ(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, vs.currentPopupAction = null
          }
          pollUserCancellation() {
            const ZZ = () => {
              var fZ, QZ;
              (null === (QZ = null === (fZ = this.authWindow) || void 0 === fZ ? void 0 : fZ.window) || void 0 === QZ ? void 0 : QZ.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(JZ(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(ZZ, gs.get())
            };
            ZZ()
          }
        }
        vs.currentPopupAction = null;
        const us = "pendingRedirect",
          qs = new Map;
        class zs extends Ns {
          constructor(ZZ, fZ) {
            super(ZZ, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], fZ, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let ZZ = qs.get(this.auth._key());
            if (!ZZ) {
              try {
                const fZ = await async function(ZZ, fZ) {
                  const QZ = cs(fZ),
                    aZ = ns(ZZ);
                  if (!await aZ._isAvailable()) return !1;
                  const sZ = "true" === await aZ._get(QZ);
                  return await aZ._remove(QZ), sZ
                }(this.resolver, this.auth) ? await super.execute() : null;
                ZZ = () => Promise.resolve(fZ)
              } catch (fZ) {
                ZZ = () => Promise.reject(fZ)
              }
              qs.set(this.auth._key(), ZZ)
            }
            return this.bypassAuthState || qs.set(this.auth._key(), (() => Promise.resolve(null))), ZZ()
          }
          async onAuthEvent(ZZ) {
            if ("signInViaRedirect" === ZZ.type) return super.onAuthEvent(ZZ);
            if ("unknown" !== ZZ.type) {
              if (ZZ.eventId) {
                const fZ = await this.auth._redirectUserForId(ZZ.eventId);
                if (fZ) return this.user = fZ, super.onAuthEvent(ZZ);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function hs(ZZ, fZ) {
          return ns(ZZ)._set(cs(fZ), "true")
        }

        function os(ZZ, fZ) {
          qs.set(ZZ._key(), fZ)
        }

        function ns(ZZ) {
          return Gf(ZZ._redirectPersistence)
        }

        function cs(ZZ) {
          return rf(us, ZZ.config.apiKey, ZZ.name)
        }

        function bs(ZZ, fZ, QZ) {
          return async function(ZZ, fZ, QZ) {
            const aZ = Ef(ZZ);
            bZ(ZZ, fZ, QQ), await aZ._initializationPromise;
            const sZ = ss(aZ, QZ);
            return await hs(sZ, aZ), sZ._openRedirect(aZ, fZ, "signInViaRedirect")
          }(ZZ, fZ, QZ)
        }

        function As(ZZ, fZ, QZ) {
          return async function(ZZ, fZ, QZ) {
            const sZ = (0, aZ.U)(ZZ);
            bZ(sZ.auth, fZ, QQ), await sZ.auth._initializationPromise;
            const GZ = ss(sZ.auth, QZ);
            await hs(GZ, sZ.auth);
            const pZ = await es(sZ);
            return GZ._openRedirect(sZ.auth, fZ, "reauthViaRedirect", pZ)
          }(ZZ, fZ, QZ)
        }

        function Ws(ZZ, fZ, QZ) {
          return async function(ZZ, fZ, QZ) {
            const sZ = (0, aZ.U)(ZZ);
            bZ(sZ.auth, fZ, QQ), await sZ.auth._initializationPromise;
            const GZ = ss(sZ.auth, QZ);
            await nQ(!1, sZ, fZ.providerId), await hs(GZ, sZ.auth);
            const pZ = await es(sZ);
            return GZ._openRedirect(sZ.auth, fZ, "linkViaRedirect", pZ)
          }(ZZ, fZ, QZ)
        }
        async function Ss(ZZ, fZ) {
          return await Ef(ZZ)._initializationPromise, Ls(ZZ, fZ, !1)
        }
        async function Ls(ZZ, fZ) {
          let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const aZ = Ef(ZZ),
            sZ = ss(aZ, fZ),
            GZ = new zs(aZ, sZ, QZ),
            pZ = await GZ.execute();
          return pZ && !QZ && (delete pZ.user._redirectEventId, await aZ._persistUserIfCurrent(pZ.user), await aZ._setRedirectUser(null, fZ)), pZ
        }
        async function es(ZZ) {
          const fZ = Wa(`${ZZ.uid}:::`);
          return ZZ._redirectEventId = fZ, await ZZ.auth._setRedirectUser(ZZ), await ZZ.auth._persistUserIfCurrent(ZZ), fZ
        }
        class Ms {
          constructor(ZZ) {
            this.auth = ZZ, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(ZZ) {
            this.consumers.add(ZZ), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, ZZ) && (this.sendToConsumer(this.queuedRedirectEvent, ZZ), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(ZZ) {
            this.consumers.delete(ZZ)
          }
          onEvent(ZZ) {
            if (this.hasEventBeenHandled(ZZ)) return !1;
            let fZ = !1;
            return this.consumers.forEach((QZ => {
              this.isEventForConsumer(ZZ, QZ) && (fZ = !0, this.sendToConsumer(ZZ, QZ), this.saveEventToCache(ZZ))
            })), this.hasHandledPotentialRedirect || ! function(ZZ) {
              switch (ZZ.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return ds(ZZ);
                default:
                  return !1
              }
            }(ZZ) || (this.hasHandledPotentialRedirect = !0, fZ || (this.queuedRedirectEvent = ZZ, fZ = !0)), fZ
          }
          sendToConsumer(ZZ, fZ) {
            var QZ;
            if (ZZ.error && !ds(ZZ)) {
              const aZ = (null === (QZ = ZZ.error.code) || void 0 === QZ ? void 0 : QZ.split("auth/")[1]) || "internal-error";
              fZ.onError(JZ(this.auth, aZ))
            } else fZ.onAuthEvent(ZZ)
          }
          isEventForConsumer(ZZ, fZ) {
            const QZ = null === fZ.eventId || !!ZZ.eventId && ZZ.eventId === fZ.eventId;
            return fZ.filter.includes(ZZ.type) && QZ
          }
          hasEventBeenHandled(ZZ) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Xs(ZZ))
          }
          saveEventToCache(ZZ) {
            this.cachedEventUids.add(Xs(ZZ)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Xs(ZZ) {
          return [ZZ.type, ZZ.eventId, ZZ.sessionId, ZZ.tenantId].filter((ZZ => ZZ)).join("-")
        }

        function ds(ZZ) {
          let {
            type: fZ,
            error: QZ
          } = ZZ;
          return "unknown" === fZ && "auth/no-auth-event" === (null === QZ || void 0 === QZ ? void 0 : QZ.code)
        }
        const Es = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          ts = /^https?/;
        async function Hs(ZZ) {
          if (ZZ.config.emulator) return;
          const {
            authorizedDomains: fZ
          } = await async function(ZZ) {
            return UZ(ZZ, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(ZZ);
          for (const aZ of fZ) try {
            if (Ps(aZ)) return
          } catch (QZ) {}
          nZ(ZZ, "unauthorized-domain")
        }

        function Ps(ZZ) {
          const fZ = eZ(),
            {
              protocol: QZ,
              hostname: aZ
            } = new URL(fZ);
          if (ZZ.startsWith("chrome-extension://")) {
            const sZ = new URL(ZZ);
            return "" === sZ.hostname && "" === aZ ? "chrome-extension:" === QZ && ZZ.replace("chrome-extension://", "") === fZ.replace("chrome-extension://", "") : "chrome-extension:" === QZ && sZ.hostname === aZ
          }
          if (!ts.test(QZ)) return !1;
          if (Es.test(ZZ)) return aZ === ZZ;
          const sZ = ZZ.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + sZ + "|" + sZ + ")$", "i").test(aZ)
        }
        const Us = new dZ(3e4, 6e4);

        function ks() {
          const ZZ = La().___jsl;
          if (null === ZZ || void 0 === ZZ ? void 0 : ZZ.H)
            for (const fZ of Object.keys(ZZ.H))
              if (ZZ.H[fZ].r = ZZ.H[fZ].r || [], ZZ.H[fZ].L = ZZ.H[fZ].L || [], ZZ.H[fZ].r = [...ZZ.H[fZ].L], ZZ.CP)
                for (let QZ = 0; QZ < ZZ.CP.length; QZ++) ZZ.CP[QZ] = null
        }
        let Vs = null;

        function Ds(ZZ) {
          return Vs = Vs || function(ZZ) {
            return new Promise(((fZ, QZ) => {
              var aZ, sZ, GZ;

              function pZ() {
                ks(), gapi.load("gapi.iframes", {
                  callback: () => {
                    fZ(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    ks(), QZ(JZ(ZZ, "network-request-failed"))
                  },
                  timeout: Us.get()
                })
              }
              if (null === (sZ = null === (aZ = La().gapi) || void 0 === aZ ? void 0 : aZ.iframes) || void 0 === sZ ? void 0 : sZ.Iframe) fZ(gapi.iframes.getContext());
              else {
                if (!(null === (GZ = La().gapi) || void 0 === GZ ? void 0 : GZ.load)) {
                  const fZ = Lf("iframefcb");
                  return La()[fZ] = () => {
                    gapi.load ? pZ() : QZ(JZ(ZZ, "network-request-failed"))
                  }, Sf(`https://apis.google.com/js/api.js?onload=${fZ}`).catch((ZZ => QZ(ZZ)))
                }
                pZ()
              }
            })).catch((ZZ => {
              throw Vs = null, ZZ
            }))
          }(ZZ), Vs
        }
        const Ys = new dZ(5e3, 15e3),
          Os = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Fs = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Ts(ZZ) {
          const fZ = ZZ.config;
          WZ(fZ.authDomain, ZZ, "auth-domain-config-required");
          const QZ = fZ.emulator ? EZ(fZ, "emulator/auth/iframe") : `https://${ZZ.config.authDomain}/__/auth/iframe`,
            GZ = {
              apiKey: fZ.apiKey,
              appName: ZZ.name,
              v: sZ.h
            },
            pZ = Fs.get(ZZ.config.apiHost);
          pZ && (GZ.eid = pZ);
          const yZ = ZZ._getFrameworks();
          return yZ.length && (GZ.fw = yZ.join(",")), `${QZ}?${(0,aZ.pb)(GZ).slice(1)}`
        }
        const Rs = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class ms {
          constructor(ZZ) {
            this.window = ZZ, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (ZZ) {}
          }
        }

        function ls(ZZ, fZ, QZ) {
          let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const pZ = Math.max((window.screen.availHeight - GZ) / 2, 0).toString(),
            yZ = Math.max((window.screen.availWidth - sZ) / 2, 0).toString();
          let rZ = "";
          const NZ = Object.assign(Object.assign({}, Rs), {
              width: sZ.toString(),
              height: GZ.toString(),
              top: pZ,
              left: yZ
            }),
            gZ = (0, aZ.X)().toLowerCase();
          QZ && (rZ = Kf(gZ) ? "_blank" : QZ), If(gZ) && (fZ = fZ || "http://localhost", NZ.scrollbars = "yes");
          const IZ = Object.entries(NZ).reduce(((ZZ, fZ) => {
            let [QZ, aZ] = fZ;
            return `${ZZ}${QZ}=${aZ},`
          }), "");
          if (function() {
              var ZZ;
              return hf(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, aZ.X)()) && !!(null === (ZZ = window.navigator) || void 0 === ZZ ? void 0 : ZZ.standalone)
            }(gZ) && "_self" !== rZ) return function(ZZ, fZ) {
            const QZ = document.createElement("a");
            QZ.href = ZZ, QZ.target = fZ;
            const aZ = document.createEvent("MouseEvent");
            aZ.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), QZ.dispatchEvent(aZ)
          }(fZ || "", rZ), new ms(null);
          const CZ = window.open(fZ || "", rZ, IZ);
          WZ(CZ, ZZ, "popup-blocked");
          try {
            CZ.focus()
          } catch (KZ) {}
          return new ms(CZ)
        }
        const xs = "__/auth/handler",
          ws = "emulator/auth/handler",
          Bs = encodeURIComponent("fac");
        async function ZG(ZZ, fZ, QZ, GZ, pZ, yZ) {
            WZ(ZZ.config.authDomain, ZZ, "auth-domain-config-required"), WZ(ZZ.config.apiKey, ZZ, "invalid-api-key");
            const rZ = {
              apiKey: ZZ.config.apiKey,
              appName: ZZ.name,
              authType: QZ,
              redirectUrl: GZ,
              v: sZ.h,
              eventId: pZ
            };
            if (fZ instanceof QQ) {
              fZ.setDefaultLanguage(ZZ.languageCode), rZ.providerId = fZ.providerId || "", (0, aZ.$)(fZ.getCustomParameters()) || (rZ.customParameters = JSON.stringify(fZ.getCustomParameters()));
              for (const [ZZ, fZ] of Object.entries(yZ || {})) rZ[ZZ] = fZ
            }
            if (fZ instanceof aQ) {
              const ZZ = fZ.getScopes().filter((ZZ => "" !== ZZ));
              ZZ.length > 0 && (rZ.scopes = ZZ.join(","))
            }
            ZZ.tenantId && (rZ.tid = ZZ.tenantId);
            const NZ = rZ;
            for (const aZ of Object.keys(NZ)) void 0 === NZ[aZ] && delete NZ[aZ];
            const gZ = await ZZ._getAppCheckToken(),
              IZ = gZ ? `#${Bs}=${encodeURIComponent(gZ)}` : "";
            return `${function(ZZ){let{config:fZ}=ZZ;if(!fZ.emulator)return`
            https: //${fZ.authDomain}/${xs}`;return EZ(fZ,ws)}(ZZ)}?${(0,aZ.pb)(NZ).slice(1)}${IZ}`}const fG="webStorageSupport";const QG=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ba,this._completeRedirectFn=Ls,this._overrideRedirectResult=os}async _openPopup(ZZ,fZ,QZ,aZ){var sZ;LZ(null===(sZ=this.eventManagers[ZZ._key()])||void 0===sZ?void 0:sZ.manager,"_initialize() not called before _openPopup()");return ls(ZZ,await ZG(ZZ,fZ,QZ,eZ(),aZ),Wa())}async _openRedirect(ZZ,fZ,QZ,aZ){await this._originValidation(ZZ);return function(ZZ){La().location.href=ZZ}(await ZG(ZZ,fZ,QZ,eZ(),aZ)),new Promise((()=>{}))}_initialize(ZZ){const fZ=ZZ._key();if(this.eventManagers[fZ]){const{manager:ZZ,promise:QZ}=this.eventManagers[fZ];return ZZ?Promise.resolve(ZZ):(LZ(QZ,"If manager is not set, promise should be"),QZ)}const QZ=this.initAndGetManager(ZZ);return this.eventManagers[fZ]={promise:QZ},QZ.catch((()=>{delete this.eventManagers[fZ]})),QZ}async initAndGetManager(ZZ){const fZ=await async function(ZZ){const fZ=await Ds(ZZ),QZ=La().gapi;return WZ(QZ,ZZ,"internal-error"),fZ.open({where:document.body,url:Ts(ZZ),messageHandlersFilter:QZ.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Os,dontclear:!0},(fZ=>new Promise((async(QZ,aZ)=>{await fZ.restyle({setHideOnLeave:!1});const sZ=JZ(ZZ,"network-request-failed"),GZ=La().setTimeout((()=>{aZ(sZ)}),Ys.get());function pZ(){La().clearTimeout(GZ),QZ(fZ)}fZ.ping(pZ).then(pZ,(()=>{aZ(sZ)}))}))))}(ZZ),QZ=new Ms(ZZ);return fZ.register("authEvent",(fZ=>{WZ(null===fZ||void 0===fZ?void 0:fZ.authEvent,ZZ,"invalid-auth-event");return{status:QZ.onEvent(fZ.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[ZZ._key()]={manager:QZ},this.iframes[ZZ._key()]=fZ,QZ}_isIframeWebStorageSupported(ZZ,fZ){this.iframes[ZZ._key()].send(fG,{type:fG},(QZ=>{var aZ;const sZ=null===(aZ=null===QZ||void 0===QZ?void 0:QZ[0])||void 0===aZ?void 0:aZ[fG];void 0!==sZ&&fZ(!!sZ),nZ(ZZ,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(ZZ){const fZ=ZZ._key();return this.originValidationPromises[fZ]||(this.originValidationPromises[fZ]=Hs(ZZ)),this.originValidationPromises[fZ]}get _shouldInitProactively(){return of()||Cf()||hf()}};class aG{constructor(ZZ){this.factorId=ZZ}_process(ZZ,fZ,QZ){switch(fZ.type){case"enroll":return this._finalizeEnroll(ZZ,fZ.credential,QZ);case"signin":return this._finalizeSignIn(ZZ,fZ.credential);default:return SZ("unexpected MultiFactorSessionType")}}}class sG extends aG{constructor(ZZ){super("phone"),this.credential=ZZ}static _fromCredential(ZZ){return new sG(ZZ)}_finalizeEnroll(ZZ,fZ,QZ){return function(ZZ,fZ){return UZ(ZZ,"POST","/v2/accounts/mfaEnrollment:finalize",PZ(ZZ,fZ))}(ZZ,{idToken:fZ,displayName:QZ,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(ZZ,fZ){return function(ZZ,fZ){return UZ(ZZ,"POST","/v2/accounts/mfaSignIn:finalize",PZ(ZZ,fZ))}(ZZ,{mfaPendingCredential:fZ,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class GG{constructor(){}static assertion(ZZ){return sG._fromCredential(ZZ)}}GG.FACTOR_ID="phone";class pG{static assertionForEnrollment(ZZ,fZ){return yG._fromSecret(ZZ,fZ)}static assertionForSignIn(ZZ,fZ){return yG._fromEnrollmentId(ZZ,fZ)}static async generateSecret(ZZ){const fZ=ZZ;WZ("undefined"!==typeof fZ.auth,"internal-error");const QZ=await(aZ=fZ.auth,sZ={idToken:fZ.credential,totpEnrollmentInfo:{}},UZ(aZ,"POST","/v2/accounts/mfaEnrollment:start",PZ(aZ,sZ)));var aZ,sZ;return rG._fromStartTotpMfaEnrollmentResponse(QZ,fZ.auth)}}pG.FACTOR_ID="totp";class yG extends aG{constructor(ZZ,fZ,QZ){super("totp"),this.otp=ZZ,this.enrollmentId=fZ,this.secret=QZ}static _fromSecret(ZZ,fZ){return new yG(fZ,void 0,ZZ)}static _fromEnrollmentId(ZZ,fZ){return new yG(fZ,ZZ)}async _finalizeEnroll(ZZ,fZ,QZ){return WZ("undefined"!==typeof this.secret,ZZ,"argument-error"),function(ZZ,fZ){return UZ(ZZ,"POST","/v2/accounts/mfaEnrollment:finalize",PZ(ZZ,fZ))}(ZZ,{idToken:fZ,displayName:QZ,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(ZZ,fZ){WZ(void 0!==this.enrollmentId&&void 0!==this.otp,ZZ,"argument-error");const QZ={verificationCode:this.otp};return function(ZZ,fZ){return UZ(ZZ,"POST","/v2/accounts/mfaSignIn:finalize",PZ(ZZ,fZ))}(ZZ,{mfaPendingCredential:fZ,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:QZ})}}class rG{constructor(ZZ,fZ,QZ,aZ,sZ,GZ,pZ){this.sessionInfo=GZ,this.auth=pZ,this.secretKey=ZZ,this.hashingAlgorithm=fZ,this.codeLength=QZ,this.codeIntervalSeconds=aZ,this.enrollmentCompletionDeadline=sZ}static _fromStartTotpMfaEnrollmentResponse(ZZ,fZ){return new rG(ZZ.totpSessionInfo.sharedSecretKey,ZZ.totpSessionInfo.hashingAlgorithm,ZZ.totpSessionInfo.verificationCodeLength,ZZ.totpSessionInfo.periodSec,new Date(ZZ.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),ZZ.totpSessionInfo.sessionInfo,fZ)}_makeTotpVerificationInfo(ZZ){return{sessionInfo:this.sessionInfo,verificationCode:ZZ}}generateQrCodeUrl(ZZ,fZ){var QZ;let aZ=!1;return(NG(ZZ)||NG(fZ))&&(aZ=!0),aZ&&(NG(ZZ)&&(ZZ=(null===(QZ=this.auth.currentUser)||void 0===QZ?void 0:QZ.email)||"unknownuser"),NG(fZ)&&(fZ=this.auth.name)),`otpauth://totp/${fZ}:${ZZ}?secret=${this.secretKey}&issuer=${fZ}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function NG(ZZ){return"undefined"===typeof ZZ||0===(null===ZZ||void 0===ZZ?void 0:ZZ.length)}var gG="@firebase/auth",IG="0.23.2";class CG{constructor(ZZ){this.auth=ZZ,this.internalListeners=new Map}getUid(){var ZZ;return this.assertAuthConfigured(),(null===(ZZ=this.auth.currentUser)||void 0===ZZ?void 0:ZZ.uid)||null}async getToken(ZZ){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(ZZ)}}addAuthTokenListener(ZZ){if(this.assertAuthConfigured(),this.internalListeners.has(ZZ))return;const fZ=this.auth.onIdTokenChanged((fZ=>{ZZ((null===fZ||void 0===fZ?void 0:fZ.stsTokenManager.accessToken)||null)}));this.internalListeners.set(ZZ,fZ),this.updateProactiveRefresh()}removeAuthTokenListener(ZZ){this.assertAuthConfigured();const fZ=this.internalListeners.get(ZZ);fZ&&(this.internalListeners.delete(ZZ),fZ(),this.updateProactiveRefresh())}assertAuthConfigured(){WZ(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const KG=(0,aZ.R)("authIdTokenMaxAge")||300;let vG=null;const uG=ZZ=>async fZ=>{const QZ=fZ&&await fZ.getIdTokenResult(),aZ=QZ&&((new Date).getTime()-Date.parse(QZ.issuedAtTime))/1e3;if(aZ&&aZ>KG)return;const sZ=null===QZ||void 0===QZ?void 0:QZ.token;vG!==sZ&&(vG=sZ,await fetch(ZZ,{method:sZ?"POST":"DELETE",headers:sZ?{Authorization:`Bearer ${sZ}`}:{}}))};function qG(){let ZZ=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,sZ.M)();const fZ=(0,sZ.C)(ZZ,"auth");if(fZ.isInitialized())return fZ.getImmediate();const QZ=Hf(ZZ,{popupRedirectResolver:QG,persistence:[ka,Ja,ba]}),GZ=(0,aZ.R)("authTokenSyncURL");if(GZ){const ZZ=uG(GZ);pa(QZ,ZZ,(()=>ZZ(QZ.currentUser))),Ga(QZ,(fZ=>ZZ(fZ)))}const pZ=(0,aZ.P)("auth");return pZ&&Pf(QZ,`http://${pZ}`),QZ}var zG;zG="Browser",(0,sZ.D)(new yZ.g("auth",((ZZ,fZ)=>{let{options:QZ}=fZ;const aZ=ZZ.getProvider("app").getImmediate(),sZ=ZZ.getProvider("heartbeat"),GZ=ZZ.getProvider("app-check-internal"),{apiKey:pZ,authDomain:yZ}=aZ.options;WZ(pZ&&!pZ.includes(":"),"invalid-api-key",{appName:aZ.name});const rZ={apiKey:pZ,authDomain:yZ,clientPlatform:zG,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:nf(zG)},NZ=new df(aZ,sZ,GZ,rZ);return function(ZZ,fZ){const QZ=(null===fZ||void 0===fZ?void 0:fZ.persistence)||[],aZ=(Array.isArray(QZ)?QZ:[QZ]).map(Gf);(null===fZ||void 0===fZ?void 0:fZ.errorMap)&&ZZ._updateErrorMap(fZ.errorMap),ZZ._initializeWithPersistence(aZ,null===fZ||void 0===fZ?void 0:fZ.popupRedirectResolver)}(NZ,QZ),NZ}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((ZZ,fZ,QZ)=>{ZZ.getProvider("auth-internal").initialize()}))),(0,sZ.D)(new yZ.g("auth-internal",(ZZ=>(ZZ=>new CG(ZZ))(Ef(ZZ.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,sZ.S)(gG,IG,function(ZZ){switch(ZZ){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(zG)),(0,sZ.S)(gG,IG,"esm2017")}};Object.freeze(modules);for(const ZZ in modules)Object.freeze(modules[ZZ]);