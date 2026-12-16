import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import { test } from "node:test";
import ts from "typescript";

const cjsRequire = createRequire(import.meta.url);
cjsRequire.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
    fileName: filename,
  }).outputText;
  module._compile(compiled, filename);
};

const { POST } = cjsRequire("../src/app/api/contact/route.ts");
const originalFetch = globalThis.fetch;
const originalConsoleError = console.error;
const envKeys = ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", "SMTP_USER", "SMTP_PASS", "CONTACT_TO"];
const originalEnv = Object.fromEntries(envKeys.map((key) => [key, process.env[key]]));

test("endpoint de contacto", { concurrency: false }, async (suite) => {
  await suite.test("rechaza solicitudes con campos obligatorios incompletos", async () => {
    const response = await POST(makeRequest({ name: "Ana", email: "ana@example.com" }));
    assert.equal(response.status, 400);
    assert.match((await response.json()).error, /obligatorios/i);
  });

  await suite.test("rechaza direcciones de correo no válidas", async () => {
    const response = await POST(makeRequest({ name: "Ana", email: "correo-inválido", message: "Hola" }));
    assert.equal(response.status, 400);
    assert.match((await response.json()).error, /email/i);
  });

  await suite.test("descarta el campo trampa sin guardar ni avisar", async () => {
    let fetchCalls = 0;
    globalThis.fetch = async () => { fetchCalls += 1; throw new Error("No debería llamar a ningún servicio"); };

    const response = await POST(makeRequest({ website: "bot-filled" }));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
    assert.equal(fetchCalls, 0);
  });

  await suite.test("guarda la solicitud y solo entonces envía el aviso", async () => {
    const calls = [];
    globalThis.fetch = async (url, options) => {
      calls.push({ url: String(url), options });
      if (calls.length === 1) return new Response(null, { status: 201 });
      return Response.json({ success: true });
    };

    const response = await POST(makeRequest({
      name: "Ana",
      email: "ana@example.com",
      need: "Web",
      message: "Necesito una página",
    }));

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
    assert.equal(calls.length, 2);
    assert.match(calls[0].url, /\/rest\/v1\/solicitudes$/);
    assert.deepEqual(JSON.parse(calls[0].options.body), {
      nombre: "Ana",
      email: "ana@example.com",
      servicio: "Web",
      mensaje: "Necesita: Web\n\nNecesito una página",
    });
    assert.match(calls[1].url, /formsubmit\.co\/ajax\//);
  });

  await suite.test("devuelve error recuperable si no se puede guardar la solicitud", async () => {
    globalThis.fetch = async () => new Response("error", { status: 503 });
    console.error = () => {};
    try {
      const response = await POST(makeRequest({ name: "Ana", email: "ana@example.com", message: "Hola" }));
      assert.equal(response.status, 503);
      assert.match((await response.json()).error, /registrar/i);
    } finally {
      console.error = originalConsoleError;
    }
  });

  await suite.test("rechaza tipos de datos inesperados", async () => {
    const response = await POST(makeRequest({ name: ["Ana"], email: "ana@example.com", message: "Hola" }));
    assert.equal(response.status, 400);
    assert.match((await response.json()).error, /válidos/i);
  });

  await suite.after(() => {
    globalThis.fetch = originalFetch;
    console.error = originalConsoleError;
    for (const key of envKeys) {
      if (originalEnv[key] === undefined) delete process.env[key];
      else process.env[key] = originalEnv[key];
    }
  });
});

function makeRequest(body) {
  process.env.SUPABASE_URL = "https://supabase.example.test";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-key";
  process.env.SMTP_USER = "contact@example.test";
  delete process.env.SMTP_PASS;
  process.env.CONTACT_TO = "contact@example.test";
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}
