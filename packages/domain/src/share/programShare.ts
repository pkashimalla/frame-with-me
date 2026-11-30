import type { StudioDayProgram } from '../calendar/dayStatus';

export type ProgramShareMoment = 'going' | 'on_set' | 'program_complete';

/** Share-safe program fields — never rates, deposit, or payment state. */
export type ProgramDayContext = {
  programId: string;
  date: string;
  placeCity: string | null;
  functionLabel: string | null;
  title: string | null;
  acceptStatus: 'accepted' | 'waiting' | 'open' | null;
};

const MONEY_PATTERN =
  /(?:₹|rs\.?|inr|u\.?p\.?i|deposit|day\s*rate|got\s*paid|payment|\d+\s*(?:k|rs|inr)\b)/i;

export function assertShareTextHasNoMoney(text: string): void {
  if (!text) return;
  if (MONEY_PATTERN.test(text)) {
    throw new Error('share_text_contains_money');
  }
}

export function toProgramDayContext(
  program: StudioDayProgram,
  extras?: { placeCity?: string | null },
): ProgramDayContext {
  const placeCity = extras?.placeCity ?? program.placeCity ?? null;
  const title = program.title?.trim() || null;
  if (title) assertShareTextHasNoMoney(title);
  if (placeCity) assertShareTextHasNoMoney(placeCity);
  if (program.functionLabel) assertShareTextHasNoMoney(program.functionLabel);

  return {
    programId: program.id,
    date: program.date,
    placeCity,
    functionLabel: program.functionLabel ?? null,
    title,
    acceptStatus: program.acceptStatus ?? null,
  };
}

/** Plain English defaults for tests; UI should prefer i18n with these slots filled. */
export function buildShareCaption(
  moment: ProgramShareMoment,
  ctx: ProgramDayContext,
): string {
  let caption = '';
  if (moment === 'going') {
    caption = ctx.placeCity
      ? `Going to ${ctx.placeCity} for a program`
      : 'Going for a program';
  } else if (moment === 'on_set') {
    caption = ctx.functionLabel ? `On set · ${ctx.functionLabel}` : 'On set';
  } else {
    caption = 'Program complete';
  }
  assertShareTextHasNoMoney(caption);
  return caption;
}

export function isShareableProgramDay(
  programs: StudioDayProgram[],
  date: string,
): boolean {
  return programs.some((p) => p.date === date);
}
