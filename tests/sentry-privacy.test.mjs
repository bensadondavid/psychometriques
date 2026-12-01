// Vérifie que la télémétrie garde une pile exploitable sans transmettre de contenu d'élève.
import assert from "node:assert/strict";
import test from "node:test";
import { scrubSentryEvent } from "../lib/monitoring/sentry-privacy.ts";

test("Sentry retire les données personnelles et pédagogiques", () => {
  const event = {
    message: "Réponse de Léa : 42",
    transaction: "/account/admin/eleves?q=lea@example.com",
    user: { email: "lea@example.com" },
    request: { data: { answer: "42" }, url: "/api?token=secret" },
    extra: { submittedAnswer: "42" },
    contexts: { form: { prompt: "Question privée" } },
    breadcrumbs: [{ message: "Question privée" }],
    tags: { email: "lea@example.com" },
    exception: {
      values: [{
        type: "Error",
        value: "Réponse de Léa : 42",
        stacktrace: { frames: [{ function: "saveAnswer", vars: { answer: "42" }, context_line: "secret" }] },
      }],
    },
  };

  const scrubbed = scrubSentryEvent(event);
  assert.equal(scrubbed.exception.values[0].type, "Error");
  assert.equal(scrubbed.exception.values[0].stacktrace.frames[0].function, "saveAnswer");
  assert.equal(scrubbed.exception.values[0].value, "Erreur applicative");
  for (const secret of ["Léa", "42", "lea@example.com", "secret", "Question privée"]) {
    assert.equal(JSON.stringify(scrubbed).includes(secret), false);
  }
});
