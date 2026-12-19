# DOOMSDAY — The Russo Cut Project

An independent, unofficial fan-campaign website built with React, TypeScript, and TanStack Start. The homepage has been rebuilt from the supplied HTML reference using responsive React components and a separate, scoped stylesheet.

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+

## Configure Supabase

Create a `.env.local` file in the project root using `.env.example` as the template:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Use the values from your own Supabase project. Do not commit `.env.local` or expose a service-role key in browser code.

The existing petition authentication and signature flow is retained:

- The petition modal offers Google sign-in and email magic-link verification.
- The auth callback verifies the session and creates one petition signature for the account.
- A duplicate signature is treated as `already_signed`.
- The hero and progress panel load the verified total through the existing `get_petition_signature_count` RPC and refresh it periodically.

This project expects the existing `petition_signatures` table, its unique constraint on the account ID, and the `get_petition_signature_count` RPC to remain configured as they were in the working project. The homepage conversion does not modify that schema.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Check and build

```bash
npm run typecheck
npm run build
npm run preview
```

## Optional community features

The homepage includes Fan Voices, Missing Scenes suggestions, and community polls. Their database objects are separate from the petition-signature system.

To enable these features, run `supabase/community_features.sql` in the Supabase SQL Editor. The script creates:

- `fan_voices`: public submissions are stored as pending; only approved messages can be read publicly. Approve messages manually in the Supabase dashboard before they appear.
- `scene_suggestions`: submissions are stored privately for review; they are not exposed to public visitors.
- `poll_votes` and `get_poll_results`: votes are stored in Supabase and only aggregate counts are exposed through the RPC.

Polls use a browser-generated identifier and a database uniqueness constraint to discourage repeat votes from the same browser. This does not prove one vote per person and should not be represented as identity-verified voting. The included forms do not implement CAPTCHA or production-grade rate limiting. Add spam protection and moderation controls before public promotion.

## Homepage sections

The single-page homepage includes the hero and live signature count, progress milestones, petition call-to-action, global movement note, Doomsday Files, Missing Scenes suggestions, Fan Voices, Polls, sharing actions, campaign history, About section, and footer. Editorial claims are intentionally marked as requiring sources or as unverified where appropriate; no fictional reports or scene confirmations are presented as facts.

## Brand and rights notice

This is an independent, unofficial fan campaign. It is not affiliated with, endorsed by, or connected to Marvel Studios, Disney, the Russo brothers, or any film rights holder. All applicable trademarks and copyrights belong to their respective owners. Use only media assets you are authorized to publish.

## Deploying

TanStack Start supports multiple hosting targets. Use the deployment adapter/plugin recommended by your chosen host. For Vercel, follow the [official TanStack Start hosting guide](https://tanstack.com/start/latest/docs/framework/react/guide/hosting) and configure the deployment integration before deploying.
