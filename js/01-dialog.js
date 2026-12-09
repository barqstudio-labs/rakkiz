/* ركّز (Rakkiz) - in-app dialog that replaces the browser's confirm() and alert().
   Used by js/60-statistics.js. */
(function () {
	var dlg = document.getElementById('rk-dialog');
	var msg = document.getElementById('rk-dialog-msg');
	var okBtn = document.getElementById('rk-dialog-ok');
	var cancelBtn = document.getElementById('rk-dialog-cancel');
	var resolver = null;

	function open(text, opts) {
		opts = opts || {};
		msg.textContent = text;
		cancelBtn.style.display = opts.alert ? 'none' : '';
		okBtn.textContent = opts.okLabel || 'موافق';
		if (dlg.open) dlg.close();
		dlg.showModal();
		return new Promise(function (resolve) {
			resolver = resolve;
		});
	}

	function settle(value) {
		var r = resolver;
		resolver = null;
		if (dlg.open) dlg.close();
		if (r) r(value);
	}

	okBtn.addEventListener('click', function () { settle(true); });
	cancelBtn.addEventListener('click', function () { settle(false); });
	dlg.addEventListener('cancel', function (e) {
		e.preventDefault();
		settle(false);
	});

	window.rkConfirm = function (text, okLabel) {
		return open(text, { okLabel: okLabel });
	};
	window.rkAlert = function (text) {
		return open(text, { alert: true });
	};
})();
