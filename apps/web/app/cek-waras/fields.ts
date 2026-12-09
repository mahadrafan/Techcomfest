export const moods = {
  tenang: "Tenang",
  biasa: "Biasa saja",
  terbebani: "Terbebani",
} as const;

export const sleepinessOptions = [
  [1, "Segar"],
  [2, "Sedikit mengantuk"],
  [3, "Cukup mengantuk"],
  [4, "Sangat mengantuk"],
  [5, "Sulit tetap terjaga"],
] as const;

const checkInDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Jakarta",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function dateInJakarta(at: Date) {
  return checkInDate.format(at);
}
