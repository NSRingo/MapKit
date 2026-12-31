import { defineConfig } from "@nsnanocat/arguments-builder";
import { argsFull } from "./arguments-builder.full.config.ts";

export default defineConfig({
	output: {
		dts: { isExported: true, path: "./src/types.d.ts" },
		preferencePanes: [{ path: "./dist/iRingo.MapKit.PreferencePanes.json", scope: "@iRingo.MapKit.Settings" }],
		surge: {
			path: "./dist/iRingo.MapKit.dev.sgmodule",
			transformEgern: { path: "./dist/iRingo.MapKit.dev.yaml" },
			template: "./template/surge.dev.handlebars",
		},
		loon: {
			path: "./dist/iRingo.MapKit.dev.lpx",
			template: "./template/loon.dev.handlebars",
		},
		customItems: [
			{ path: "./dist/iRingo.MapKit.dev.srmodule", template: "./template/shadowrocket.dev.handlebars" },
			{
				path: "./dist/iRingo.MapKit.dev.snippet",
				template: "./template/quantumultx.dev.handlebars",
			},
			{
				path: "./dist/iRingo.MapKit.dev.stoverride",
				template: "./template/stash.dev.handlebars",
			},
		],
	},
	args: argsFull,
});
