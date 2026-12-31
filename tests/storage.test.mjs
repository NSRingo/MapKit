import assert from "node:assert/strict";
import test from "node:test";

test("MapKit reads the saved dispatcher without overriding an explicit storage choice", async () => {
    globalThis.$environment = { "surge-version": "test" };
    globalThis.$persistentStore = {
        read: key => key === "iRingo" ? JSON.stringify({ MapKit: { Settings: { UrlInfoSet: { Dispatcher: "Apple" } } } }) : null,
    };
    const { default: setENV } = await import("../src/function/setENV.mjs");
    const { default: database } = await import("../src/function/database.mjs");
    for (const [storage, expected] of [[undefined, "Apple"], ["PersistentStore", "Apple"], ["Argument", "AutoNavi"], ["database", "AutoNavi"]]) {
        globalThis.$argument = { Storage: storage, UrlInfoSet: { Dispatcher: "AutoNavi" }, LogLevel: "OFF" };
        const { Settings } = await setENV("iRingo", "MapKit", structuredClone(database));
        assert.equal(Settings.UrlInfoSet.Dispatcher, expected);
    }
});
