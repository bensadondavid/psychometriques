import type { ErrorEvent } from "@sentry/nextjs";

/** Ne transmet que la pile et le type d'erreur : les réponses et données d'élèves peuvent apparaître dans les messages ou le contexte HTTP. */
export function scrubSentryEvent(event: ErrorEvent): ErrorEvent {
  delete event.user;
  delete event.request;
  delete event.extra;
  delete event.contexts;
  delete event.breadcrumbs;
  delete event.message;
  delete event.tags;
  delete event.logentry;
  delete event.transaction;
  delete event.fingerprint;

  for (const exception of event.exception?.values ?? []) {
    exception.value = "Erreur applicative";
    delete exception.mechanism?.data;
    for (const frame of exception.stacktrace?.frames ?? []) {
      delete frame.vars;
      delete frame.context_line;
      delete frame.pre_context;
      delete frame.post_context;
    }
  }

  return event;
}
