/**
 * Active Bake Mode: countdown timer + Web Audio chime + Screen Wake Lock.
 */

export function formatCountdown(totalSec) {
    const safe = Math.max(0, Math.floor(totalSec));
    const hrs = Math.floor(safe / 3600);
    const mins = Math.floor((safe % 3600) / 60);
    const secs = safe % 60;
    if (hrs > 0) {
        return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function playKitchenChime() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;

        [587.33, 880].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + i * 0.18);
            gain.gain.setValueAtTime(0.001, now + i * 0.18);
            gain.gain.exponentialRampToValueAtTime(0.22, now + i * 0.18 + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.18 + 0.75);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + i * 0.18);
            osc.stop(now + i * 0.18 + 0.8);
        });
    } catch {
        // AudioContext may be blocked if no user gesture occurred
    }
}

export function createTimerController(onUpdate, onComplete) {
    let intervalId = null;
    const timer = {
        active: false,
        running: false,
        finished: false,
        stepId: null,
        label: '',
        totalSec: 0,
        remainingSec: 0
    };

    function emit() {
        onUpdate({ ...timer });
    }

    function stopInterval() {
        if (intervalId !== null) {
            clearInterval(intervalId);
            intervalId = null;
        }
    }

    function tick() {
        if (!timer.running) return;
        if (timer.remainingSec > 1) {
            timer.remainingSec -= 1;
            emit();
            return;
        }
        timer.remainingSec = 0;
        timer.running = false;
        timer.finished = true;
        stopInterval();
        playKitchenChime();
        emit();
        if (onComplete) onComplete({ ...timer });
    }

    return {
        start(stepId, label, minutes) {
            stopInterval();
            const totalSec = Math.max(1, Math.round(minutes * 60));
            timer.active = true;
            timer.running = true;
            timer.finished = false;
            timer.stepId = stepId;
            timer.label = label;
            timer.totalSec = totalSec;
            timer.remainingSec = totalSec;

            if ('Notification' in window && Notification.permission === 'default') {
                Notification.requestPermission().catch(() => {});
            }

            intervalId = setInterval(tick, 1000);
            emit();
        },
        togglePause() {
            if (!timer.active || timer.finished) return;
            if (timer.running) {
                timer.running = false;
                stopInterval();
            } else {
                timer.running = true;
                intervalId = setInterval(tick, 1000);
            }
            emit();
        },
        reset() {
            if (!timer.active) return;
            stopInterval();
            timer.running = false;
            timer.finished = false;
            timer.remainingSec = timer.totalSec;
            emit();
        },
        dismiss() {
            stopInterval();
            timer.active = false;
            timer.running = false;
            timer.finished = false;
            timer.stepId = null;
            emit();
        },
        getState() {
            return { ...timer };
        }
    };
}

export function createWakeLockController(onStatusChange) {
    let sentinel = null;
    let enabled = false;
    const supported = typeof navigator !== 'undefined' && 'wakeLock' in navigator;

    async function requestLock() {
        if (!supported) return false;
        try {
            sentinel = await navigator.wakeLock.request('screen');
            sentinel.addEventListener('release', () => {
                sentinel = null;
                if (!enabled) onStatusChange({ supported, active: false });
            });
            onStatusChange({ supported, active: true });
            return true;
        } catch {
            enabled = false;
            onStatusChange({ supported, active: false });
            return false;
        }
    }

    if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
            if (enabled && document.visibilityState === 'visible' && !sentinel) {
                requestLock();
            }
        });
    }

    return {
        isSupported: () => supported,
        isActive: () => Boolean(sentinel),
        async toggle() {
            if (!supported) return false;
            if (enabled && sentinel) {
                enabled = false;
                await sentinel.release();
                sentinel = null;
                onStatusChange({ supported, active: false });
                return false;
            }
            enabled = true;
            return requestLock();
        }
    };
}
