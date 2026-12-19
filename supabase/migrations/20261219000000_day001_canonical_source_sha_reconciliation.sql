-- HNK CODEX — Day 001 canonical source SHA reconciliation
-- Additive correction. The historical migration 20260908011647 is immutable.
-- This migration only advances the active Day 001 registry and canonical day row
-- from the recorded legacy SHA to the approved source SHA.
-- It aborts on unexpected state; it does not assume or silently repair drift.

begin;

do $$
declare
  v_contract_count integer;
  v_day_count integer;
begin
  select count(*)::integer
    into v_contract_count
  from hnk_private.completion_contract_registry
  where completion_contract_id = 'HNK-KETHER-D001-COMP-V2'
    and quest_definition_id = 'HNK-KETHER-D001-V2'
    and day = 1
    and status = 'active'
    and canonical_source_sha in (
      'a01d13b43cbddb92236fc1e3b6c2a7e140d87d29',
      '6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366'
    );

  if v_contract_count <> 1 then
    raise exception
      'day001_canonical_sha_reconciliation_precondition_failed: expected exactly one active V2 contract with a recognized SHA, found %',
      v_contract_count;
  end if;

  select count(*)::integer
    into v_day_count
  from public.codex_days
  where day = 1
    and status = 'canon'
    and source_sha in (
      'a01d13b43cbddb92236fc1e3b6c2a7e140d87d29',
      '6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366'
    );

  if v_day_count <> 1 then
    raise exception
      'day001_canonical_sha_reconciliation_precondition_failed: expected exactly one canonical Day 001 row with a recognized SHA, found %',
      v_day_count;
  end if;

  update hnk_private.completion_contract_registry
  set canonical_source_sha = '6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366',
      updated_at = now()
  where completion_contract_id = 'HNK-KETHER-D001-COMP-V2'
    and quest_definition_id = 'HNK-KETHER-D001-V2'
    and day = 1
    and status = 'active'
    and canonical_source_sha = 'a01d13b43cbddb92236fc1e3b6c2a7e140d87d29';

  update public.codex_days
  set source_sha = '6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366'
  where day = 1
    and status = 'canon'
    and source_sha = 'a01d13b43cbddb92236fc1e3b6c2a7e140d87d29';

  if not exists (
    select 1
    from hnk_private.completion_contract_registry
    where completion_contract_id = 'HNK-KETHER-D001-COMP-V2'
      and quest_definition_id = 'HNK-KETHER-D001-V2'
      and day = 1
      and status = 'active'
      and canonical_source_sha = '6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366'
  ) then
    raise exception 'day001_canonical_sha_reconciliation_postcondition_failed: active completion contract SHA is not canonical';
  end if;

  if not exists (
    select 1
    from public.codex_days
    where day = 1
      and status = 'canon'
      and source_sha = '6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366'
  ) then
    raise exception 'day001_canonical_sha_reconciliation_postcondition_failed: canonical day source SHA is not current';
  end if;
end;
$$;

commit;
