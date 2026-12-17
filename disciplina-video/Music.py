import json, wave
import numpy as np

Total = json.load(open("Timing.json"))["Total"]
Sr = 44100
N = int(Total * Sr)
T = np.arange(N) / Sr
Rng = np.random.default_rng(4)

# Drone
Drone = np.zeros(N)
for F, A in [(55, 0.5), (82.4, 0.25), (110, 0.2)]:
    for Det in (-0.4, 0, 0.4):
        Drone += A * np.sin(2 * np.pi * (F + Det) * T + Rng.random() * 6)
Drone *= 0.6 + 0.4 * np.sin(2 * np.pi * T / 8)

# Pad
Pad = np.zeros(N)
Chords = [[110, 130.8, 164.8], [87.3, 110, 130.8], [98, 123.5, 146.8], [110, 130.8, 164.8]]
Seg = 4.0
for I in range(int(Total / Seg) + 1):
    Chord = Chords[I % 4]
    A, B = int(I * Seg * Sr), min(N, int((I + 1) * Seg * Sr + Sr))
    L = B - A
    if L <= 0:
        continue
    Env = np.minimum(1, np.minimum(np.arange(L) / (Sr * 1.5), (L - np.arange(L)) / (Sr * 1.5)))
    for F in Chord:
        for Det in (-0.6, 0.6):
            Pad[A:B] += 0.12 * Env * np.sin(2 * np.pi * (F * 2 + Det) * T[A:B])

# Pulse
Pulse = np.zeros(N)
Bpm = 84
Step = 60 / Bpm
for K in np.arange(1.0, Total - 1, Step):
    A = int(K * Sr)
    L = int(0.5 * Sr)
    if A + L > N:
        break
    Tt = np.arange(L) / Sr
    Freq = 48 + 90 * np.exp(-Tt * 28)
    Pulse[A:A + L] += 0.9 * np.sin(2 * np.pi * np.cumsum(Freq) / Sr) * np.exp(-Tt * 7)

# Bells
Bells = np.zeros(N)
Notes = [440, 523.3, 659.3, 587.3, 523.3, 392]
for I, K in enumerate(np.arange(2.0, Total - 3, Step * 2)):
    A = int(K * Sr)
    L = int(2.2 * Sr)
    if A + L > N:
        break
    Tt = np.arange(L) / Sr
    F = Notes[I % len(Notes)]
    Bells[A:A + L] += 0.07 * (np.sin(2 * np.pi * F * Tt) + 0.4 * np.sin(2 * np.pi * F * 2.01 * Tt)) * np.exp(-Tt * 2.2)

# Riser
Riser = np.zeros(N)
Rs = int((Total - 6.5) * Sr)
Rl = int(4.5 * Sr)
Nz = Rng.standard_normal(Rl)
Env = (np.arange(Rl) / Rl) ** 2
Lp = np.convolve(Nz, np.ones(12) / 12, mode="same")
Riser[Rs:Rs + Rl] = 0.12 * Lp * Env

Mix = Drone * 0.35 + Pad + Pulse * 0.5 + Bells + Riser
Ir = Rng.standard_normal(int(2.5 * Sr)) * np.exp(-np.arange(int(2.5 * Sr)) / (Sr * 0.7))
Wet = np.fft.irfft(np.fft.rfft(Mix, N + len(Ir)) * np.fft.rfft(Ir, N + len(Ir)))[:N]
Wet /= np.max(np.abs(Wet)) + 1e-9
Mix = Mix / (np.max(np.abs(Mix)) + 1e-9) * 0.7 + Wet * 0.3
Fade = np.minimum(1, np.minimum(T / 1.5, (Total - T) / 2.0))
Mix = Mix * Fade
Mix = Mix / np.max(np.abs(Mix)) * 0.8
Pcm = (np.stack([Mix, np.roll(Mix, 180)], 1) * 32767).astype(np.int16)
W = wave.open("Music.wav", "wb")
W.setnchannels(2)
W.setsampwidth(2)
W.setframerate(Sr)
W.writeframes(Pcm.tobytes())
W.close()
