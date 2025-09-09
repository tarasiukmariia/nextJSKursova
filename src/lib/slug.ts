const map: Record<string, string> = {
  а:"a", б:"b", в:"v", г:"h", ґ:"g", д:"d", е:"e", є:"ie", ж:"zh", з:"z", і:"i", ї:"i", й:"i",
  к:"k", л:"l", м:"m", н:"n", о:"o", п:"p", р:"r", с:"s", т:"t", у:"u", ф:"f", х:"kh", ц:"ts",
  ч:"ch", ш:"sh", щ:"shch", ь:"", ю:"iu", я:"ia",
};
function translit(input: string) {
  return input
    .toLowerCase()
    .split("")
    .map((ch) => {
      const base = map[ch];
      if (base) return base;
      if (/[a-z0-9]/.test(ch)) return ch;
      if (/\s|[_\.,:;\/\\]+/.test(ch)) return "-";
      return "";
    })
    .join("")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function uniqueSlug(
  baseTitle: string,
  check: (slug: string) => Promise<boolean>,
) {
  const base = translit(baseTitle) || "post";
  let candidate = base;
  let i = 2;
  while (await check(candidate)) candidate = `${base}-${i++}`;
  return candidate;
}
