import json, subprocess

T = json.load(open("Timing.json"))
Args = ["ffmpeg", "-y", "-v", "error", "-i", "Silent.mp4", "-stream_loop", "-1", "-i", "Fundo.mp3"]
Parts = []
for I, L in enumerate(T["Lines"]):
    Args += ["-i", f"voice/{I:02d}.wav"]
    Ms = int(L["Start"] * 1000)
    Parts.append(f"[{I+2}:a]aformat=sample_rates=44100:channel_layouts=stereo,adelay={Ms}|{Ms}[v{I}]")
N = len(T["Lines"])
Mix = "".join(f"[v{I}]" for I in range(N))
F = ";".join(Parts) + f";{Mix}amix=inputs={N}:normalize=0,equalizer=f=140:t=h:w=100:g=3,equalizer=f=3500:t=q:w=1:g=4,acompressor=threshold=-26dB:ratio=6:attack=5:release=80:makeup=4,asoftclip=type=tanh,aecho=0.8:0.4:45:0.12,volume=1.5,apad=whole_dur={T['Total']}[voice];[voice]asplit[vo][sc];[1:a]aformat=sample_rates=44100:channel_layouts=stereo,afade=t=in:d=1,afade=t=out:st={T["Total"]-2.4}:d=2.4,volume=0.2[m];[m][sc]sidechaincompress=threshold=0.02:ratio=6:attack=20:release=400[duck];[duck][vo]amix=inputs=2:normalize=0,alimiter=limit=0.95[a]"
Args += ["-filter_complex", F, "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", str(T["Total"]), "Disciplina.mp4"]
subprocess.run(Args, check=True)
