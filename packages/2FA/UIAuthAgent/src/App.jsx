import { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import { v4 as uuidv4 } from 'uuid';
import { Mic, MicOff, Volume2, VolumeX, Copy, PhoneCall, PhoneOff, Circle, Square, MessageSquare, LogOut, User } from 'lucide-react';
import AuthScreen from './AuthScreen.jsx';
import { DEFAULT_MAGIC_LINK_API_URL, consumeMagicLinkAccess, isSecureMagicLinkApi } from './auth/magicLinkClient.js';
import { createDpopProof } from './auth/dpopClient.js';
import { uiConfig } from './config/uiConfig.runtime.js';
import './App.css';

const { app, classes, runtime } = uiConfig;

function App() {
  const [user, setUser] = useState(null);
  const [roomId, setRoomId] = useState(() => (
    new URLSearchParams(window.location.search).get(runtime.roomParam) || ''
  ));
  const [inCall, setInCall] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerMuted, setIsSpeakerMuted] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [ttsText, setTtsText] = useState('');
  const [handoffLoading, setHandoffLoading] = useState(() => (
    new URLSearchParams(window.location.search).has(runtime.authAccessParam)
  ));
  const [fadeIn, setFadeIn] = useState(() => (
    sessionStorage.getItem(runtime.authFadeStorageKey) === runtime.authFadeEnabledValue
  ));

  const socketRef = useRef();
  const peerRef = useRef();
  const localStreamRef = useRef();
  const remoteStreamRef = useRef();
  const remoteAudioRef = useRef();
  const mediaRecorderRef = useRef();
  const recordedChunksRef = useRef([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const access = params.get(runtime.authAccessParam);
    const sessionId = params.get(runtime.authSessionParam) ||
      sessionStorage.getItem(runtime.secureSessionStorageKey) ||
      '';
    let cancelled = false;

    if (access) {
      consumeMagicLinkAccess({
        apiUrl: DEFAULT_MAGIC_LINK_API_URL,
        access,
        sessionId,
        dpopProofFactory: isSecureMagicLinkApi(DEFAULT_MAGIC_LINK_API_URL) ? createDpopProof : undefined,
      })
        .then((data) => {
          if (cancelled) return;
          localStorage.setItem(runtime.tokenStorageKey, data.token);
          localStorage.setItem(runtime.userStorageKey, data.username);
          setUser({ token: data.token, username: data.username });
          params.delete(runtime.authAccessParam);
          params.delete(runtime.authSessionParam);
          const nextQuery = params.toString();
          window.history.replaceState({}, '', `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}`);
        })
        .catch(() => {
          if (!cancelled) {
            localStorage.removeItem(runtime.tokenStorageKey);
            localStorage.removeItem(runtime.userStorageKey);
          }
        })
        .finally(() => {
          if (!cancelled) {
            setHandoffLoading(false);
            sessionStorage.removeItem(runtime.authFadeStorageKey);
            window.setTimeout(() => setFadeIn(false), runtime.fadeOutMs);
          }
        });

      return () => {
        cancelled = true;
      };
    }

    const token = localStorage.getItem(runtime.tokenStorageKey);
    const username = localStorage.getItem(runtime.userStorageKey);
    if (token && username) {
      fetch(`${runtime.socketServerUrl}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(res => {
          if (res.ok) return res.json();
          throw new Error(app.alerts.tokenExpired);
        })
        .then(data => setUser({ token, username: data.username }))
        .catch(() => {
          localStorage.removeItem(runtime.tokenStorageKey);
          localStorage.removeItem(runtime.userStorageKey);
        });
    }

    return () => {
      cancelled = true;
    };
  }, []);

  const handleLogin = ({ token, username }) => {
    setUser({ token, username });
  };

  const handleLogout = () => {
    if (inCall) endCall();
    localStorage.removeItem(runtime.tokenStorageKey);
    localStorage.removeItem(runtime.userStorageKey);
    setUser(null);
  };

  const generateLink = () => {
    const newRoomId = uuidv4();
    setRoomId(newRoomId);
    window.history.pushState({}, '', `/?${runtime.roomParam}=${newRoomId}`);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert(app.alerts.copied);
  };

  const startCall = async () => {
    if (!roomId) {
      alert(app.alerts.roomRequired);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      localStreamRef.current = stream;

      socketRef.current = io(runtime.socketServerUrl, {
        auth: { token: user.token },
      });

      socketRef.current.on('connect', () => {
        socketRef.current.emit('join-room', roomId, socketRef.current.id);
      });

      socketRef.current.on('connect_error', (err) => {
        console.error(app.logs.socketConnectionError, err.message);
        if (
          err.message.includes(runtime.socketAuthErrorKeyword) ||
          err.message.includes(runtime.socketTokenErrorKeyword)
        ) {
          alert(app.alerts.tokenExpired);
          handleLogout();
        }
      });

      socketRef.current.on('user-connected', async (userId) => {
        createPeerConnection(userId, true);
      });

      socketRef.current.on('signal', async (data) => {
        if (!peerRef.current) {
          createPeerConnection(data.from, false);
        }

        try {
          if (data.signal.type === 'offer') {
            await peerRef.current.setRemoteDescription(new RTCSessionDescription(data.signal));
            const answer = await peerRef.current.createAnswer();
            await peerRef.current.setLocalDescription(answer);
            socketRef.current.emit('signal', { to: data.from, from: socketRef.current.id, signal: answer });
          } else if (data.signal.type === 'answer') {
            await peerRef.current.setRemoteDescription(new RTCSessionDescription(data.signal));
          } else if (data.signal.candidate) {
            await peerRef.current.addIceCandidate(new RTCIceCandidate(data.signal));
          }
        } catch (err) {
          console.error(app.logs.signalError, err);
        }
      });

      setInCall(true);

    } catch (err) {
      console.error(app.alerts.microphoneDenied, err);
      alert(app.alerts.microphoneDenied);
    }
  };

  const createPeerConnection = (partnerId, isInitiator) => {
    const peer = new RTCPeerConnection({
      iceServers: [{ urls: runtime.webrtcStunServerUrl }]
    });
    peerRef.current = peer;

    localStreamRef.current.getTracks().forEach(track => {
      peer.addTrack(track, localStreamRef.current);
    });

    peer.ontrack = (event) => {
      remoteStreamRef.current = event.streams[0];
      if (remoteAudioRef.current) {
        remoteAudioRef.current.srcObject = event.streams[0];
      }
    };

    peer.onicecandidate = (event) => {
      if (event.candidate) {
        socketRef.current.emit('signal', {
          to: partnerId,
          from: socketRef.current.id,
          signal: event.candidate
        });
      }
    };

    if (isInitiator) {
      const dataChannel = peer.createDataChannel(runtime.webrtcDataChannel);
      setupDataChannel(dataChannel);
    } else {
      peer.ondatachannel = (event) => {
        setupDataChannel(event.channel);
      };
    }

    if (isInitiator) {
      peer.createOffer().then(offer => {
        peer.setLocalDescription(offer);
        socketRef.current.emit('signal', {
          to: partnerId,
          from: socketRef.current.id,
          signal: offer
        });
      });
    }
  };

  const setupDataChannel = (channel) => {
    channel.onmessage = (event) => {
      const msg = new SpeechSynthesisUtterance(event.data);
      msg.lang = runtime.speechLanguage;
      window.speechSynthesis.speak(msg);
    };
    peerRef.current.dataChannel = channel;
  };

  const endCall = () => {
    if (peerRef.current) peerRef.current.close();
    if (socketRef.current) socketRef.current.disconnect();
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => track.stop());
    }
    setInCall(false);
    peerRef.current = null;
    socketRef.current = null;
    localStreamRef.current = null;
  };

  const toggleMute = () => {
    if (localStreamRef.current) {
      const audioTrack = localStreamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsMuted(!audioTrack.enabled);
      }
    }
  };

  const toggleSpeakerMute = () => {
    if (remoteAudioRef.current) {
      remoteAudioRef.current.muted = !remoteAudioRef.current.muted;
      setIsSpeakerMuted(remoteAudioRef.current.muted);
    }
  };

  const startRecording = () => {
    if (!localStreamRef.current || !remoteStreamRef.current) {
      alert(app.alerts.waitConnectionToRecord);
      return;
    }

    const audioContext = new AudioContext();
    const dest = audioContext.createMediaStreamDestination();

    const localSource = audioContext.createMediaStreamSource(localStreamRef.current);
    const remoteSource = audioContext.createMediaStreamSource(remoteStreamRef.current);

    localSource.connect(dest);
    remoteSource.connect(dest);

    const recorder = new MediaRecorder(dest.stream);
    mediaRecorderRef.current = recorder;
    recordedChunksRef.current = [];

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) recordedChunksRef.current.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(recordedChunksRef.current, { type: 'audio/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${runtime.recordingFilePrefix}-${Date.now()}.webm`;
      a.click();
    };

    recorder.start();
    setIsRecording(true);
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const sendTTS = (e) => {
    e.preventDefault();
    if (peerRef.current && peerRef.current.dataChannel && peerRef.current.dataChannel.readyState === 'open') {
      peerRef.current.dataChannel.send(ttsText);
      setTtsText('');
    } else {
      alert(app.alerts.dataChannelUnavailable);
    }
  };

  if (!user) {
    return (
      <div className={`${classes.app.container} ${fadeIn ? classes.app.fadeIn : ''}`}>
        {handoffLoading ? (
          <main className={classes.app.panel}>
            <p className={classes.app.subtitle}>{app.handoffLoading}</p>
          </main>
        ) : (
          <AuthScreen onLogin={handleLogin} />
        )}
      </div>
    );
  }

  return (
    <div className={`${classes.app.container} ${fadeIn ? classes.app.fadeIn : ''}`}>
      <audio ref={remoteAudioRef} autoPlay />

      <main className={classes.app.panel}>
        <div className={classes.app.userHeader}>
          <div className={classes.app.userInfo}>
            <User size={18} />
            <span>{user.username}</span>
          </div>
          <button onClick={handleLogout} className={classes.app.logoutButton} title={app.titles.logout}>
            <LogOut size={18} />
          </button>
        </div>

        <h1 className={classes.app.title}>{app.call.title}</h1>
        <p className={classes.app.subtitle}>{app.call.subtitle}</p>

        {!inCall ? (
          <div className={classes.app.preCall}>
            <div className={classes.app.roomControl}>
              <input
                type="text"
                readOnly
                value={roomId ? window.location.href : app.call.noRoom}
                className={classes.app.roomInput}
              />
              <button onClick={roomId ? copyLink : generateLink} className={classes.app.primaryButton}>
                {roomId ? <><Copy size={18} /> {app.call.copyLink}</> : app.call.createRoom}
              </button>
            </div>
            {roomId && (
              <button onClick={startCall} className={`${classes.app.successButton} ${classes.app.largeButton}`}>
                <PhoneCall size={24} /> {app.call.enterCall}
              </button>
            )}
          </div>
        ) : (
          <div className={classes.app.inCall}>
            <div className={classes.app.statusIndicator}>
              <div className={classes.app.pulseRing}></div>
              <span>{app.call.connectedPrefix} {roomId}</span>
            </div>

            <div className={classes.app.controls}>
              <button
                onClick={toggleMute}
                className={`${classes.app.iconButton} ${isMuted ? classes.app.activeDanger : ''}`}
                title={app.titles.muteMicrophone}
              >
                {isMuted ? <MicOff size={28} /> : <Mic size={28} />}
              </button>

              <button
                onClick={toggleSpeakerMute}
                className={`${classes.app.iconButton} ${isSpeakerMuted ? classes.app.activeDanger : ''}`}
                title={app.titles.muteSpeaker}
              >
                {isSpeakerMuted ? <VolumeX size={28} /> : <Volume2 size={28} />}
              </button>

              {!isRecording ? (
                <button onClick={startRecording} className={classes.app.iconButton} title={app.titles.record}>
                  <Circle size={28} className={classes.app.recordIcon} />
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  className={`${classes.app.iconButton} ${classes.app.activeDanger}`}
                  title={app.titles.stopRecording}
                >
                  <Square size={28} />
                </button>
              )}

              <button
                onClick={endCall}
                className={`${classes.app.iconButton} ${classes.app.endCall}`}
                title={app.titles.endCall}
              >
                <PhoneOff size={28} />
              </button>
            </div>

            <div className={classes.app.ttsSection}>
              <h3><MessageSquare size={18} /> {app.call.ttsTitle}</h3>
              <form onSubmit={sendTTS} className={classes.app.ttsForm}>
                <input
                  type="text"
                  value={ttsText}
                  onChange={e => setTtsText(e.target.value)}
                  placeholder={app.call.ttsPlaceholder}
                  className={classes.app.ttsInput}
                />
                <button type="submit" className={classes.app.secondaryButton}>{app.call.ttsSubmit}</button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
