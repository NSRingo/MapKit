import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const dev = process.env.CHANNEL === "dev";
const suffix = dev ? ".dev" : "";
const version = dev ? `dev.${execFileSync("git", ["rev-parse", "--short=7", "HEAD"], { encoding: "utf8" }).trim()}` : process.env.BUILD_VERSION || "0.0.0-local";

test("MapKit HEAD reports the build and GET returns the channel panel", async () => {
    const body = await readFile("dist/iRingo.MapKit.PreferencePanes.json", "utf8");
    const panel = JSON.parse(body);
    assert.ok(Array.isArray(panel));
    assert.equal(panel.length, dev ? 17 : 9);
    assert.ok(panel.every(field => field.id.startsWith("@iRingo.MapKit.Settings.") && !field.id.endsWith(".Storage")));
    assert.equal(panel.some(field => field.id.endsWith(".GeoManifest.Dynamic.Config.CountryCode")), dev);
    assert.ok(panel.some(field => field.id.endsWith(".UrlInfoSet.Dispatcher")));
    const script = await readFile(`dist/config${suffix}.bundle.js`, "utf8");
    for (const method of ["HEAD", "GET"]) {
        for (const quantumult of [true, false]) {
            let result;
            vm.runInNewContext(script, {
                $request: { method },
                ...(quantumult ? { $task: {} } : {}),
                $done(value) {
                    result = quantumult ? value : value.response;
                },
            });
            assert.equal(result.status, quantumult ? "HTTP/1.1 200 OK" : 200);
            assert.equal(result.headers["X-PreferencePanes-Version"], version);
            assert.equal(result.headers["Cache-Control"], "no-store");
            assert.equal(result.headers["Content-Type"], "application/json; charset=utf-8");
            assert.equal(result.body, method === "HEAD" ? "" : body);
        }
    }
});
