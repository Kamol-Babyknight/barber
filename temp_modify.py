from pathlib import Path

path = Path('src/widgets/hero/ui/Hero.tsx')
text = path.read_text(encoding='utf-8')
needle = "type TimePresetKey = 'any' | 'morning' | 'afternoon' | 'evening' | 'custom'\n\n"
replace = "type TimePresetKey = 'any' | 'morning' | 'afternoon' | 'evening' | 'custom'\n\ntype AgeOptionKey = 'adult' | 'child'\n\n"
if needle not in text:
    raise SystemExit('needle not found')
text = text.replace(needle, replace)
path.write_text(text, encoding='utf-8')
