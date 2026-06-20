const { ipcRenderer } = require("electron");
const tzdb = require("@vvo/tzdb");
const cities = require("all-the-cities");
const { isLinux } = require("../../components/constants.js");

// Pass modules down to the page
window.ipcRenderer = ipcRenderer;
window.isLinux = isLinux;
window.fixedNames = require("../data/SdrFixedNames.json");
window.tzdb = tzdb;
window.cities = cities;
