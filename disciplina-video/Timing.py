import json, os, wave

Lines = json.load(open("Script.json"))
Out = []
Cursor = 0.9
for I, L in enumerate(Lines):
    Path = f"voice/{I:02d}.wav"
    if os.path.exists(Path):
        W = wave.open(Path)
        Dur = W.getnframes() / W.getframerate()
    else:
        Dur = len(L["Text"].split()) * 0.4 + 0.3
    Out.append({"Text": L["Text"], "Tag": L["Tag"], "Start": round(Cursor, 3), "End": round(Cursor + Dur, 3)})
    Cursor += Dur + 0.45
Total = round(Cursor + 2.2, 3)
json.dump({"Total": Total, "Lines": Out}, open("Timing.json", "w"), indent=1)
print(Total)
