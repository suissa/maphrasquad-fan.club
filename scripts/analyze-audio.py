
import wave, subprocess, json, os
src = "/mnt/d/www/Freelas/_____suissadev/Maphra/clip/media/kill-or-be-killed.webm"
wav = "/tmp/ao.wav"
subprocess.run(["ffmpeg","-y","-v","error","-i",src,"-ac","1","-ar","22050",wav],check=True)
w = wave.open(wav); n=w.getnframes(); sr=w.getframerate()
import struct, array
a = array.array("h"); a.frombytes(w.readframes(n))
win = int(sr*0.05)  # 50ms
rms=[]
for i in range(0,len(a)-win,win):
    s=0
    for v in a[i:i+win]:
        s+=v*v
    rms.append((s/win)**0.5)
db=[20*__import__("math").log10(r/32768+1e-9) for r in rms]
# smooth
sm=[]
for i in range(len(db)):
    lo=max(0,i-3); hi=min(len(db),i+4); sm.append(sum(db[lo:hi])/(hi-lo))
# onset detection: energy rise
onsets=[]
for i in range(2,len(sm)-1):
    if sm[i]-sm[i-1] > 2.2 and sm[i] > -42:
        if not onsets or (i-onsets[-1])>6:
            onsets.append(i)
# sections: classify loud (> -26 dB) vs quiet
secs=[]
for i in range(0,len(sm)-20,20):
    seg=sm[i:i+20]
    secs.append((i*0.05, sum(seg)/len(seg)))
loud=[(t,round(v,1)) for t,v in secs if v>-30]
quiet=[(t,round(v,1)) for t,v in secs if v<=-30]
def runs(lst):
    out=[]
    for t,v in lst:
        if out and t-out[-1][1]<0.35: out[-1][1]=t; out[-1][2]=max(out[-1][2],v)
        else: out.append([t,t,v])
    return [(round(a,1),round(b,1),c) for a,b,c in out]
print("LOUD_RUNS", runs(loud))
print("QUIET_RUNS", runs(quiet))
print("ONSETS", [round(i*0.05,2) for i in onsets][:200])
print("PEAK", round(max(sm),1), "MIN", round(min(sm),1), "DUR", round(len(a)/sr,2))
