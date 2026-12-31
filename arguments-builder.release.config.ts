import { defineConfig } from "@nsnanocat/arguments-builder";
import { args } from "./arguments-builder.full.config.ts";

export default defineConfig({
	output: {
		surge: {
			path: "./dist/iRingo.MapKit.sgmodule",
			transformEgern: {
				path: "./dist/iRingo.MapKit.yaml",
			},
		},
		loon: {
			path: "./dist/iRingo.MapKit.lpx",
		},
		customItems: [
			{ path: "./dist/iRingo.MapKit.srmodule", template: "./template/shadowrocket.handlebars" },
			{
				path: "./dist/iRingo.MapKit.snippet",
				template: "./template/quantumultx.handlebars",
			},
			{
				path: "./dist/iRingo.MapKit.stoverride",
				template: "./template/stash.handlebars",
			},
		],
		boxjs: {
			path: "./dist/boxjs.settings.json",
			scope: "@iRingo.MapKit.Settings",
		},
		preferencePanes: [{ path: "./dist/iRingo.MapKit.PreferencePanes.json", scope: "@iRingo.MapKit.Settings" }],
	},
	args,
});
