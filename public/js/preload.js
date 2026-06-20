const { contextBridge, ipcRenderer } = require("electron");
const tzdb = require("@vvo/tzdb");
const cities = require("all-the-cities");

const allowedSendChannels = ["toggle", "pings", "openExternal"];
const allowedReceiveChannels = ["status", "toggle"];

contextBridge.exposeInMainWorld("ipcRenderer", {
	send: (channel, data) => {
		if (allowedSendChannels.includes(channel)) {
			ipcRenderer.send(channel, data);
		}
	},
	on: (channel, func) => {
		if (allowedReceiveChannels.includes(channel)) {
			ipcRenderer.on(channel, (event, ...args) => func(event, ...args));
		}
	}
});

contextBridge.exposeInMainWorld("isLinux", !["win32", "darwin"].includes(process.platform));
contextBridge.exposeInMainWorld("fixedNames", require("../data/SdrFixedNames.json"));
contextBridge.exposeInMainWorld("tzdb", tzdb);
contextBridge.exposeInMainWorld("cities", cities);
