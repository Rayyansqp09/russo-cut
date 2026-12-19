-- Optional community features for the Russo Cut Project homepage.
-- Run this in Supabase SQL Editor after reviewing the policies.
-- This does NOT modify petition_signatures or its existing RPC function.

create table if not exists public.fan_voices (
  id uuid primary key default gen_random_uuid(),
  display_name text not null default 'Anonymous Supporter',
  message text not null,
  approved boolean not null default false,
  created_at timestamptz not null default now(),
  constraint fan_voices_display_name_length
    check (char_length(trim(display_name)) between 1 and 40),
  constraint fan_voices_message_length
    check (char_length(trim(message)) between 1 and 800)
);

alter table public.fan_voices enable row level security;

drop policy if exists "Anyone can submit a fan voice" on public.fan_voices;
create policy "Anyone can submit a fan voice"
on public.fan_voices
for insert
to anon, authenticated
with check (
  char_length(trim(display_name)) between 1 and 40
  and char_length(trim(message)) between 1 and 800
  and approved = false
);

drop policy if exists "Public can read approved fan voices" on public.fan_voices;
create policy "Public can read approved fan voices"
on public.fan_voices
for select
to anon, authenticated
using (approved = true);

create table if not exists public.scene_suggestions (
  id uuid primary key default gen_random_uuid(),
  description text not null,
  source_url text,
  reasoning text,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  constraint scene_suggestions_description_length
    check (char_length(trim(description)) between 1 and 1000),
  constraint scene_suggestions_reasoning_length
    check (reasoning is null or char_length(trim(reasoning)) <= 1500),
  constraint scene_suggestions_https_source
    check (source_url is null or source_url ~ '^https://'),
  constraint scene_suggestions_status
    check (status in ('pending', 'approved', 'rejected'))
);

alter table public.scene_suggestions enable row level security;

drop policy if exists "Anyone can submit a scene suggestion" on public.scene_suggestions;
create policy "Anyone can submit a scene suggestion"
on public.scene_suggestions
for insert
to anon, authenticated
with check (
  char_length(trim(description)) between 1 and 1000
  and (source_url is null or source_url ~ '^https://')
  and (reasoning is null or char_length(trim(reasoning)) <= 1500)
  and status = 'pending'
);

create table if not exists public.poll_votes (
  id uuid primary key default gen_random_uuid(),
  poll_key text not null,
  option_index integer not null,
  voter_id uuid not null,
  created_at timestamptz not null default now(),
  constraint poll_votes_allowed_poll
    check (poll_key in ('rushed', 'watch', 'support')),
  constraint poll_votes_allowed_option
    check (
      (poll_key = 'rushed' and option_index between 0 and 2)
      or (poll_key = 'watch' and option_index between 0 and 2)
      or (poll_key = 'support' and option_index between 0 and 2)
    ),
  constraint poll_votes_one_per_browser
    unique (poll_key, voter_id)
);

alter table public.poll_votes enable row level security;

drop policy if exists "Anyone can cast a community poll vote" on public.poll_votes;
create policy "Anyone can cast a community poll vote"
on public.poll_votes
for insert
to anon, authenticated
with check (
  poll_key in ('rushed', 'watch', 'support')
  and option_index between 0 and 2
);

-- Vote totals are exposed through this aggregate function, not by granting
-- public SELECT access to the underlying voter IDs.
create or replace function public.get_poll_results(p_poll_key text)
returns table(option_index integer, vote_count bigint)
language sql
stable
security definer
set search_path = pg_catalog, public
as $$
  select pv.option_index, count(*)::bigint as vote_count
  from public.poll_votes as pv
  where pv.poll_key = p_poll_key
    and p_poll_key in ('rushed', 'watch', 'support')
  group by pv.option_index
  order by pv.option_index;
$$;

revoke all on function public.get_poll_results(text) from public;
grant execute on function public.get_poll_results(text) to anon, authenticated;

grant insert on public.fan_voices to anon, authenticated;
grant select on public.fan_voices to anon, authenticated;
grant insert on public.scene_suggestions to anon, authenticated;
grant insert on public.poll_votes to anon, authenticated;
