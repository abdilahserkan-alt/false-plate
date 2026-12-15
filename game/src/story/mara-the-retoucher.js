// Mara the Retoucher, rival and deadline in one person. She holds pages of
// the archive; every page she gains changes which ending the sky gets.
export const MARA = {
  name: 'Mara the Retoucher',
  law: 'Every difference is a lie one picture tells.',
  intro: 'Mara retouched the observatory archive for twenty-seven years, '
    + 'one prettier sky at a time. You are the clerk sent to stamp which '
    + 'picture is lying — plate by plate, lie by lie, before she finishes.',
};

export function maraBanner(state, clockText) {
  return `MARA RETOUCHES THIS PLATE IN ${clockText} \u00b7 SHE HOLDS ${state.maraPages} OF 18 PAGES`;
}
