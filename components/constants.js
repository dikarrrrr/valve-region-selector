const PROTO_MASK = 0x80000000;
const JOBID_NONE = "18446744073709551615";
const isLinux = !["win32", "darwin"].includes(process.platform);
const isDebugging = process.argv.join(" ").includes("--inspect") || process.argv[0].endsWith("electron.exe");

module.exports = {
	PROTO_MASK,
	JOBID_NONE,
	isLinux,
	isDebugging
};
