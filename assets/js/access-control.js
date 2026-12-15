(function () {
	'use strict';

	var SESSION_KEY = 'study-resources-access';
	var PIN_HASH = '4b25f73aca982c5321a68e50f0f2f0261eae182acaac7caa739ed1c8b96dca34';

	function hasAccess() {
		try {
			return sessionStorage.getItem(SESSION_KEY) === 'granted';
		} catch (error) {
			return false;
		}
	}

	function grantAccess() {
		try {
			sessionStorage.setItem(SESSION_KEY, 'granted');
			return true;
		} catch (error) {
			return false;
		}
	}

	function revokeAccess() {
		try {
			sessionStorage.removeItem(SESSION_KEY);
		} catch (error) {}
	}

	function sha256(value) {
		if (!window.crypto || !window.crypto.subtle) {
			return Promise.reject(new Error('Secure verification is unavailable.'));
		}
		return crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)).then(function (buffer) {
			return Array.from(new Uint8Array(buffer), function (byte) {
				return byte.toString(16).padStart(2, '0');
			}).join('');
		});
	}

	window.StudyAccess = {
		sessionKey: SESSION_KEY,
		hasAccess: hasAccess,
		grantAccess: grantAccess,
		revokeAccess: revokeAccess,
		verifyPin: function (pin) {
			return sha256(pin).then(function (hash) {
				return hash === PIN_HASH;
			});
		}
	};
})();
