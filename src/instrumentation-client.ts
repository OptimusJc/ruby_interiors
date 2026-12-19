// This file configures the initialization of Sentry on the client.
// The added config here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://af6653c35a9ba7b1d45cae73b52d716e@o4511637358247936.ingest.us.sentry.io/4511637369585664",

  // Add optional integrations for additional features
  integrations: [Sentry.replayIntegration()],

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  tracesSampleRate: 1,
  // Enable logs to be sent to Sentry
  enableLogs: true,

  // Define how likely Replay events are sampled.
  // This sets the sample rate to be 10%. You may want this to be 100% while
  // in development and sample at a lower rate in production
  replaysSessionSampleRate: 0.1,

  // Define how likely Replay events are sampled when an error occurs.
  replaysOnErrorSampleRate: 1.0,

  // Enable sending user PII (Personally Identifiable Information)
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#sendDefaultPii
  sendDefaultPii: true,

  // Next.js rejects a page change with this error when a newer navigation
  // replaces it (e.g. a second click while the first page is still loading).
  // It is expected behaviour, not a bug, so keep it out of Sentry.
  ignoreErrors: [/Loading initial props cancelled/, /Abort fetching component for route/],
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
