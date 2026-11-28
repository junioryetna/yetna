type SoundName = 'hover' | 'click' | 'swoosh-1' | 'swoosh-2'

const STORAGE_KEY = 'portfolio_audio_muted'
const EVENT = 'audio-mute-changed'

class AudioSystem {
  private ctx: AudioContext | null = null
  private enabled = true

  constructor() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved !== null) this.enabled = saved !== 'true'
    } catch {
      /* storage unavailable */
    }
  }

  isMuted() {
    return !this.enabled
  }

  setMuted(muted: boolean) {
    this.enabled = !muted
    try {
      localStorage.setItem(STORAGE_KEY, String(muted))
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent(EVENT, { detail: { muted } }))
  }

  onChange(cb: (muted: boolean) => void) {
    const handler = (e: Event) => cb((e as CustomEvent).detail.muted)
    window.addEventListener(EVENT, handler)
    return () => window.removeEventListener(EVENT, handler)
  }

  private getContext() {
    if (!this.ctx) {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return null
      this.ctx = new Ctor()
    }
    if (this.ctx.state === 'suspended') this.ctx.resume()
    return this.ctx
  }

  play(name: SoundName, volume = 1) {
    if (!this.enabled) return
    const ctx = this.getContext()
    if (!ctx) return
    const t = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)

    const envelope = (peak: number, attack: number, end: number) => {
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(peak * volume, t + attack)
      gain.gain.exponentialRampToValueAtTime(0.001, t + end)
      osc.start(t)
      osc.stop(t + end)
    }

    switch (name) {
      case 'hover':
        osc.type = 'sine'
        osc.frequency.setValueAtTime(800, t)
        osc.frequency.exponentialRampToValueAtTime(1200, t + 0.05)
        envelope(0.05, 0.01, 0.05)
        break
      case 'click':
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(300, t)
        osc.frequency.exponentialRampToValueAtTime(100, t + 0.1)
        envelope(0.2, 0.02, 0.1)
        break
      case 'swoosh-2':
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(400, t)
        osc.frequency.exponentialRampToValueAtTime(2000, t + 0.1)
        envelope(0.15, 0.02, 0.1)
        break
      case 'swoosh-1': {
        osc.type = 'sine'
        osc.frequency.setValueAtTime(100, t)
        osc.frequency.exponentialRampToValueAtTime(600, t + 0.15)
        osc.frequency.exponentialRampToValueAtTime(100, t + 0.3)
        const len = Math.floor(0.3 * ctx.sampleRate)
        const buffer = ctx.createBuffer(1, len, ctx.sampleRate)
        const data = buffer.getChannelData(0)
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
        const noise = ctx.createBufferSource()
        noise.buffer = buffer
        const filter = ctx.createBiquadFilter()
        filter.type = 'bandpass'
        filter.frequency.setValueAtTime(1000, t)
        filter.frequency.linearRampToValueAtTime(3000, t + 0.15)
        const noiseGain = ctx.createGain()
        noiseGain.gain.setValueAtTime(0, t)
        noiseGain.gain.linearRampToValueAtTime(0.05 * volume, t + 0.15)
        noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.3)
        noise.connect(filter)
        filter.connect(noiseGain)
        noiseGain.connect(ctx.destination)
        noise.start(t)
        noise.stop(t + 0.3)
        envelope(0.1, 0.1, 0.3)
        break
      }
    }
  }
}

export const audioSystem = new AudioSystem()
