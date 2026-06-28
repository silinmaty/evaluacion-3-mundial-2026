export const groups = [
  {
    name: 'A',
    teams: [
      { name: 'México', code: 'mx', emoji: '🇲🇽', fifa: 'MEX' },
      { name: 'Sudáfrica', code: 'za', emoji: '🇿🇦', fifa: 'RSA' },
      { name: 'Corea del Sur', code: 'kr', emoji: '🇰🇷', fifa: 'KOR' },
      { name: 'Chequia', code: 'cz', emoji: '🇨🇿', fifa: 'CZE' },
    ],
  },
  {
    name: 'B',
    teams: [
      { name: 'Canadá', code: 'ca', emoji: '🇨🇦', fifa: 'CAN' },
      { name: 'Bosnia y Herzegovina', code: 'ba', emoji: '🇧🇦', fifa: 'BIH' },
      { name: 'Qatar', code: 'qa', emoji: '🇶🇦', fifa: 'QAT' },
      { name: 'Suiza', code: 'ch', emoji: '🇨🇭', fifa: 'SUI' },
    ],
  },
  {
    name: 'C',
    teams: [
      { name: 'Brasil', code: 'br', emoji: '🇧🇷', fifa: 'BRA' },
      { name: 'Marruecos', code: 'ma', emoji: '🇲🇦', fifa: 'MAR' },
      { name: 'Haití', code: 'ht', emoji: '🇭🇹', fifa: 'HAI' },
      { name: 'Escocia', code: 'gb-sct', emoji: '🏴', fifa: 'SCO' },
    ],
  },
  {
    name: 'D',
    teams: [
      { name: 'Estados Unidos', code: 'us', emoji: '🇺🇸', fifa: 'USA' },
      { name: 'Paraguay', code: 'py', emoji: '🇵🇾', fifa: 'PAR' },
      { name: 'Australia', code: 'au', emoji: '🇦🇺', fifa: 'AUS' },
      { name: 'Turquía', code: 'tr', emoji: '🇹🇷', fifa: 'TUR' },
    ],
  },
  {
    name: 'E',
    teams: [
      { name: 'Alemania', code: 'de', emoji: '🇩🇪', fifa: 'GER' },
      { name: 'Curazao', code: 'cw', emoji: '🇨🇼', fifa: 'CUW' },
      { name: 'Costa de Marfil', code: 'ci', emoji: '🇨🇮', fifa: 'CIV' },
      { name: 'Ecuador', code: 'ec', emoji: '🇪🇨', fifa: 'ECU' },
    ],
  },
  {
    name: 'F',
    teams: [
      { name: 'Países Bajos', code: 'nl', emoji: '🇳🇱', fifa: 'NED' },
      { name: 'Japón', code: 'jp', emoji: '🇯🇵', fifa: 'JPN' },
      { name: 'Suecia', code: 'se', emoji: '🇸🇪', fifa: 'SWE' },
      { name: 'Túnez', code: 'tn', emoji: '🇹🇳', fifa: 'TUN' },
    ],
  },
  {
    name: 'G',
    teams: [
      { name: 'Bélgica', code: 'be', emoji: '🇧🇪', fifa: 'BEL' },
      { name: 'Egipto', code: 'eg', emoji: '🇪🇬', fifa: 'EGY' },
      { name: 'Irán', code: 'ir', emoji: '🇮🇷', fifa: 'IRN' },
      { name: 'Nueva Zelanda', code: 'nz', emoji: '🇳🇿', fifa: 'NZL' },
    ],
  },
  {
    name: 'H',
    teams: [
      { name: 'España', code: 'es', emoji: '🇪🇸', fifa: 'ESP' },
      { name: 'Cabo Verde', code: 'cv', emoji: '🇨🇻', fifa: 'CPV' },
      { name: 'Arabia Saudita', code: 'sa', emoji: '🇸🇦', fifa: 'KSA' },
      { name: 'Uruguay', code: 'uy', emoji: '🇺🇾', fifa: 'URU' },
    ],
  },
  {
    name: 'I',
    teams: [
      { name: 'Francia', code: 'fr', emoji: '🇫🇷', fifa: 'FRA' },
      { name: 'Senegal', code: 'sn', emoji: '🇸🇳', fifa: 'SEN' },
      { name: 'Iraq', code: 'iq', emoji: '🇮🇶', fifa: 'IRQ' },
      { name: 'Noruega', code: 'no', emoji: '🇳🇴', fifa: 'NOR' },
    ],
  },
  {
    name: 'J',
    teams: [
      { name: 'Argentina', code: 'ar', emoji: '🇦🇷', fifa: 'ARG' },
      { name: 'Argelia', code: 'dz', emoji: '🇩🇿', fifa: 'ALG' },
      { name: 'Austria', code: 'at', emoji: '🇦🇹', fifa: 'AUT' },
      { name: 'Jordania', code: 'jo', emoji: '🇯🇴', fifa: 'JOR' },
    ],
  },
  {
    name: 'K',
    teams: [
      { name: 'Portugal', code: 'pt', emoji: '🇵🇹', fifa: 'POR' },
      { name: 'República Democrática del Congo', code: 'cd', emoji: '🇨🇩', fifa: 'COD' },
      { name: 'Uzbekistán', code: 'uz', emoji: '🇺🇿', fifa: 'UZB' },
      { name: 'Colombia', code: 'co', emoji: '🇨🇴', fifa: 'COL' },
    ],
  },
  {
    name: 'L',
    teams: [
      { name: 'Inglaterra', code: 'gb-eng', emoji: '🏴', fifa: 'ENG' },
      { name: 'Croacia', code: 'hr', emoji: '🇭🇷', fifa: 'CRO' },
      { name: 'Ghana', code: 'gh', emoji: '🇬🇭', fifa: 'GHA' },
      { name: 'Panamá', code: 'pa', emoji: '🇵🇦', fifa: 'PAN' },
    ],
  },
]

export const teams = groups.flatMap((group) =>
  group.teams.map((team) => ({ ...team, countryCode: team.code, group: group.name })),
)

export const groupsWithCountryCodes = groups.map((group) => ({
  ...group,
  teams: group.teams.map((team) => ({ ...team, countryCode: team.code })),
}))
