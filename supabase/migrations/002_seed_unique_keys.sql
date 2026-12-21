-- Run AFTER duplicates are cleared (admin seed now dedupes first).
-- Prevents duplicate seed rows at the database level.
create unique index if not exists zcode_packages_name_uidx on public.zcode_packages (lower(name));
create unique index if not exists zcode_faqs_question_uidx on public.zcode_faqs (lower(question));
create unique index if not exists zcode_testimonials_quote_uidx on public.zcode_testimonials (lower(quote));
