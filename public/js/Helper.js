var Helper = (function () {
	let _IterateGameElements = function (callback) {
		let games = $("#game-tabs-container > div > div").toArray();
		let obj = {};
		for (let game of games) {
			if (!game.id) {
				continue;
			}

			let parts = game.id.split("_");
			let appID = parts[0];
			let sdr = parts[1];
			let el = $(game);
			let ping = el.find("input.slider").val();
			let mode = el.find(".custom-checkbox > input").attr("data-mode");

			if (!obj[appID]) {
				obj[appID] = [];
			}

			obj[appID].push(callback({ sdr, ping, mode }));
		}

		return obj;
	};

	let _ApplySliderState = function (div, mode, ping) {
		let checkbox = div.find(".custom-checkbox > input.custom-control-input");
		let slider = div.find("input.slider");
		let input = div.find("#input > input.form-control");

		checkbox.attr("data-mode", mode);
		div.toggleClass("indeterminate", mode === "2");
		div.toggleClass("disabled", mode === "0");
		div.toggleClass("enabled", mode === "1");

		if (ping !== undefined && mode === "1") {
			slider.val(ping);
			input.val(ping);
		}
	};

	let _FetchSDR = function (appid) {
		return new Promise((resolve, reject) => {
			fetch("https://api.steampowered.com/ISteamApps/GetSDRConfig/v1/?appid=" + appid).then((res) => {
				return res.json();
			}).then((json) => {
				if (json.success !== 1 || !json.pops) {
					resolve({
						appid: appid,
						pops: {}
					});
				} else {
					resolve({
						appid: appid,
						pops: json.pops
					});
				}
			}).catch((err) => {
				resolve({
					appid: appid,
					pops: {}
				});
			});
		});
	};

	let _GetPingData = function () {
		let modes = {
			"1": null, // Enabled (Use custom ping) - uses actual ping value
			"0": "10000", // Disabled (Force 10000 ping)
			"2": "-1" // Indeterminate (Use real ping)
		};

		return _IterateGameElements(function (data) {
			let mode = data.mode;
			if (!modes[mode] && modes[mode] !== null) {
				mode = "1";
			}

			return {
				sdr: data.sdr,
				ping: modes[mode] !== null ? modes[mode] : data.ping
			};
		});
	};

	let _SetPingData = function (pings) {
		for (let appid in pings) {
			let game = $("#game-tabs-container > #" + appid);

			for (let ping of pings[appid]) {
				let div = game.find("#" + appid + "_" + ping.sdr);
				let mode;

				if (ping.ping == -1) {
					mode = "2";
				} else if (ping.ping == 10000) {
					mode = "0";
				} else {
					mode = "1";
				}

				_ApplySliderState(div, mode, ping.ping);
			}
		}
	};

	return {
		FetchSDR: _FetchSDR,
		GetPingData: _GetPingData,
		SetPingData: _SetPingData,
		IterateGameElements: _IterateGameElements,
		ApplySliderState: _ApplySliderState
	};
})();

(function () {
})();
