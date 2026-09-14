import assert from "node:assert/strict";
import { test } from "node:test";
import type { LightMyRequestResponse } from "fastify";
import { buildApp } from "./app.js";
import { MemoryRepository } from "./repositories/index.js";

const workspace = (email: string, organisationName: string) => ({ organisationName, firstName: "Test", lastName: "Owner", email, password: "SecurePass123!" });
const cookieFrom = (response: LightMyRequestResponse) => response.headers["set-cookie"]?.toString().split(";")[0] ?? "";

test("health endpoint responds", async () => {
  const app = buildApp({ repository: new MemoryRepository(), authSecret: "test-secret-that-is-long-enough-1234" });
  const response = await app.inject({ method: "GET", url: "/health" });
  assert.equal(response.statusCode, 200);
  assert.equal(response.json().status, "ok");
  await app.close();
});

test("workspace registration creates an authenticated owner", async () => {
  const repository = new MemoryRepository();
  const app = buildApp({ repository, authSecret: "test-secret-that-is-long-enough-1234" });
  const registration = await app.inject({ method: "POST", url: "/v1/auth/register", payload: workspace("owner@harbour.test", "Harbour Care") });
  assert.equal(registration.statusCode, 201);
  const me = await app.inject({ method: "GET", url: "/v1/auth/me", headers: { cookie: cookieFrom(registration) } });
  assert.equal(me.statusCode, 200);
  assert.equal(me.json().data.role, "owner");
  assert.equal(repository.audits[0]?.action, "workspace.created");
  await app.close();
});

test("recruitment records are isolated between organisations", async () => {
  const repository = new MemoryRepository();
  const app = buildApp({ repository, authSecret: "test-secret-that-is-long-enough-1234" });
  const alpha = await app.inject({ method: "POST", url: "/v1/auth/register", payload: workspace("alpha@test.local", "Alpha Supports") });
  const beta = await app.inject({ method: "POST", url: "/v1/auth/register", payload: workspace("beta@test.local", "Beta Supports") });
  const alphaCookie = cookieFrom(alpha); const betaCookie = cookieFrom(beta);
  const created = await app.inject({ method: "POST", url: "/v1/candidates", headers: { cookie: alphaCookie }, payload: { firstName: "Mia", lastName: "Thompson", email: "mia@example.test", location: "Parramatta, NSW", score: 94, source: "direct" } });
  assert.equal(created.statusCode, 201);
  const alphaList = await app.inject({ method: "GET", url: "/v1/candidates", headers: { cookie: alphaCookie } });
  const betaList = await app.inject({ method: "GET", url: "/v1/candidates", headers: { cookie: betaCookie } });
  assert.equal(alphaList.json().data.length, 1);
  assert.equal(betaList.json().data.length, 0);
  const crossTenantMove = await app.inject({ method: "PATCH", url: `/v1/candidates/${created.json().data.id}/stage`, headers: { cookie: betaCookie }, payload: { stage: "offer" } });
  assert.equal(crossTenantMove.statusCode, 404);
  await app.close();
});

test("candidate can be converted to an onboarding employee once", async () => {
  const app = buildApp({ repository: new MemoryRepository(), authSecret: "test-secret-that-is-long-enough-1234" });
  const registration = await app.inject({ method: "POST", url: "/v1/auth/register", payload: workspace("people@test.local", "People Supports") });
  const cookie = cookieFrom(registration);
  const candidate = await app.inject({ method: "POST", url: "/v1/candidates", headers: { cookie }, payload: { firstName: "Amara", lastName: "Okafor", email: "amara@example.test", location: "Liverpool, NSW", score: 91, source: "referral" } });
  const converted = await app.inject({ method: "POST", url: `/v1/candidates/${candidate.json().data.id}/convert`, headers: { cookie } });
  assert.equal(converted.statusCode, 201);
  assert.equal(converted.json().data.employee.status, "onboarding");
  const repeated = await app.inject({ method: "POST", url: `/v1/candidates/${candidate.json().data.id}/convert`, headers: { cookie } });
  assert.equal(repeated.statusCode, 409);
  await app.close();
});
