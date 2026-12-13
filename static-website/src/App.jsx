import { useState } from 'react'

const features = [
  {
    title: 'Retain Talent',
    text: 'Increase average employee tenure and save tens of thousands of dollars in turnover costs.',
    icon: (
      <>
        <circle cx="17" cy="13" r="6.5" />
        <path d="M5 40v-5a10 10 0 0 1 10-10h4a10 10 0 0 1 10 10v5" />
        <circle cx="35" cy="14" r="5.5" />
        <path d="M34 26h2a9 9 0 0 1 9 9v4" />
      </>
    ),
  },
  {
    title: 'Unlock Additional Rewards',
    text: 'Our in-network apartment operators contribute to employee rent rewards, amplifying the value of your benefit.',
    icon: (
      <>
        <path d="M24 4 45 15 24 26 3 15Z" />
        <path d="m3 25 21 11 21-11" />
        <path d="m3 34 21 11 21-11" />
      </>
    ),
  },
  {
    title: 'Finetune Workforce Planning',
    text: 'Customize reward amounts and payout terms to align with your workforce goals.',
    icon: (
      <>
        <path d="M4 11h23M37 11h7M4 25h6M20 25h24M4 39h23M37 39h7" />
        <circle cx="32" cy="11" r="5" />
        <circle cx="15" cy="25" r="5" />
        <circle cx="32" cy="39" r="5" />
      </>
    ),
  },
]

// Google Apps Script web app that appends [timestamp, email] to the signup sheet
const SIGNUP_URL =
  'https://script.google.com/macros/s/AKfycbx8G0v5lqjeAYG-XXRvSWuo-fMKHTABy2rGv4w6vqx3GV4R_7wPijVotPgALUSR6MD7rA/exec'

const messages = {
  idle: 'Be the first to know when we launch.',
  sending: 'Saving your email…',
  done: 'Thanks! You’re on the list.',
  error: 'Something went wrong. Please check your email and try again.',
}

const noteStyles = {
  idle: 'text-[length:--spacing(20)] text-note narrow:text-[length:--spacing(14)]',
  sending: 'text-[length:--spacing(26)] font-extrabold narrow:text-[length:--spacing(16)] text-orange',
  done: 'text-[length:--spacing(26)] font-extrabold narrow:text-[length:--spacing(16)] text-emerald-600',
  error: 'text-[length:--spacing(26)] font-extrabold narrow:text-[length:--spacing(16)] text-red-600',
}

function Spinner({ className }) {
  return (
    <span
      className={`inline-block size-[1.1em] animate-spin rounded-full border-[0.14em] border-t-transparent ${className}`}
      aria-hidden="true"
    />
  )
}

function App() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const sending = status === 'sending'
  // Disabled while saving, and after a successful signup until the email changes
  const busy = sending || status === 'done'

  async function handleSubmit(event) {
    event.preventDefault()
    if (busy) return
    setStatus('sending')

    try {
      const response = await fetch(SIGNUP_URL, {
        method: 'POST',
        body: new URLSearchParams({ email: email.trim() }),
      })
      const result = await response.json()
      if (!result.ok) throw new Error('Signup rejected')
      setStatus('done')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    // Spacing utilities are scaled by --spacing: one pixel of the 1672 x 941
    // design (or of a 375 x 850 phone layout), so the page always fits 100svh.
    <main className="relative isolate flex h-svh flex-col items-center justify-center overflow-hidden bg-white px-5 pt-24 pb-140 text-center leading-[1.2] text-slate antialiased [--spacing:min(100vw/1672,100svh/941,1.25px)] narrow:px-20 narrow:pt-16 narrow:pb-40 narrow:[--spacing:min(100vw/375,100svh/850,1.3px)]">
      <p className="text-[length:--spacing(62)] leading-none font-extrabold tracking-[-0.02em] text-orange narrow:text-[length:--spacing(45)]">
        Aboderi
      </p>
      <p className="mt-40 rounded-[--spacing(14)] bg-peach px-23 py-11 text-[length:--spacing(23.5)] font-semibold text-orange narrow:mt-24 narrow:rounded-[--spacing(10)] narrow:px-16 narrow:py-7 narrow:text-[length:--spacing(15)]">
        A New Frontier for Employee Benefits
      </p>

      <h1 className="mt-26 text-[length:--spacing(66)] leading-[1.02] font-extrabold tracking-[-0.022em] text-navy narrow:mt-18 narrow:text-[length:--spacing(29)]">
        Give your employees <br className="hidden narrow:inline" />
        what they really need:
        <span className="block text-[1.4em] text-orange">
          <em className="relative inline-block">
            Rent
            <svg
              className="absolute -bottom-[0.1em] -left-[0.05em] h-[0.15em] w-[105%] fill-none stroke-orange stroke-6"
              strokeLinecap="round"
              viewBox="0 0 180 14"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M5 10C55 4 120 3 175 7" />
            </svg>
          </em>{' '}
          help.
        </span>
      </h1>

      <p className="mt-34 text-[length:--spacing(30)] leading-[1.18] narrow:mt-22 narrow:max-w-340 narrow:text-[length:--spacing(17)] narrow:leading-[1.4]">
        Offer contributions of 1–10% toward employees’ rent at tenure milestones—and{' '}
        <br className="narrow:hidden" />
        deliver the most meaningful addition to compensation since the salary.
      </p>

      <form
        className="mt-41 flex w-785 max-w-full gap-16 narrow:mt-26 narrow:w-335 narrow:flex-col narrow:gap-10"
        onSubmit={handleSubmit}
      >
        <label className="flex h-62 min-w-0 flex-1 cursor-text items-center gap-16 rounded-[--spacing(14)] border border-field bg-white px-28 focus-within:border-orange focus-within:ring-3 focus-within:ring-orange/20 narrow:h-50 narrow:w-full narrow:flex-none narrow:gap-12 narrow:rounded-[--spacing(10)] narrow:px-18">
          <svg
            className="w-29 flex-none fill-none stroke-muted stroke-[2.2] narrow:w-22"
            strokeLinejoin="round"
            viewBox="0 0 28 22"
            aria-hidden="true"
          >
            <rect x="1.5" y="1.5" width="25" height="19" rx="2.5" />
            <path d="m3 4 11 9 11-9" />
          </svg>
          <input
            className="min-w-0 flex-1 bg-transparent text-[length:--spacing(20)] text-navy outline-none placeholder:text-muted narrow:text-[length:--spacing(16)]"
            type="email"
            required
            autoComplete="email"
            aria-label="Work email"
            placeholder="Enter your work email"
            readOnly={sending}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (status !== 'sending') setStatus('idle')
            }}
          />
        </label>
        <button
          className="flex w-262 cursor-pointer items-center justify-center gap-[--spacing(12)] rounded-[--spacing(14)] bg-orange text-[length:--spacing(23)] font-bold whitespace-nowrap text-white transition-colors hover:bg-orange-dark focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:bg-muted/60 disabled:hover:bg-muted/60 narrow:h-50 narrow:w-full narrow:rounded-[--spacing(10)] narrow:text-[length:--spacing(16)]"
          type="submit"
          disabled={busy}
        >
          {sending && <Spinner className="border-white" />}
          {sending ? 'Saving…' : 'Get Early Access'}
        </button>
      </form>

      <p
        className={`mt-20 flex items-center gap-[--spacing(10)] narrow:mt-12 ${noteStyles[status]}`}
        role="status"
      >
        {sending && <Spinner className="border-orange" />}
        {messages[status]}
      </p>

      <ul className="mt-64 flex w-1600 max-w-full text-left narrow:mt-32 narrow:w-335 narrow:flex-col narrow:gap-18">
        {features.map((feature) => (
          <li
            key={feature.title}
            className="flex flex-1 items-center gap-26 border-line pr-26 pl-42 not-first:border-l narrow:gap-16 narrow:px-0 narrow:not-first:border-l-0"
          >
            <span className="grid h-82 w-85 flex-none place-items-center rounded-[--spacing(14)] bg-peach narrow:size-56 narrow:rounded-[--spacing(10)]">
              <svg
                className="w-49 fill-none stroke-orange stroke-3 narrow:w-32"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 48 50"
                aria-hidden="true"
              >
                {feature.icon}
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-[length:--spacing(25)] leading-[1.3] font-extrabold tracking-[-0.015em] text-navy narrow:text-[length:--spacing(17)]">
                {feature.title}
              </h2>
              <p className="text-[length:--spacing(18.5)] leading-[1.28] narrow:text-[length:--spacing(13)]">
                {feature.text}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <footer className="absolute inset-x-0 bottom-16 text-[length:--spacing(17)] text-note narrow:bottom-12 narrow:text-[length:--spacing(12)]">
        © 2026 Aboderi, Inc. Made in San Francisco.
      </footer>

      <svg
        className="absolute bottom-0 left-0 -z-10 h-130 w-full narrow:h-80"
        viewBox="0 811 1672 130"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wave-left" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ff6a2a" stopOpacity="0.055" />
            <stop offset="0.3" stopColor="#ff6a2a" stopOpacity="0.1" />
            <stop offset="1" stopColor="#ff6a2a" stopOpacity="0.115" />
          </linearGradient>
          <linearGradient id="wave-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff6a2a" stopOpacity="0.14" />
            <stop offset="1" stopColor="#ff6a2a" stopOpacity="0.07" />
          </linearGradient>
          <linearGradient id="wave-middle" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ff6a2a" stopOpacity="0.115" />
            <stop offset="0.6" stopColor="#ff6a2a" stopOpacity="0.105" />
            <stop offset="1" stopColor="#ff6a2a" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <path
          fill="url(#wave-left)"
          d="M0 815C13.3 817 53.3 821.8 80 827C106.7 832.2 133.3 839.2 160 846C186.7 852.8 213.3 861.2 240 868C266.7 874.8 293.3 881.2 320 887C346.7 892.8 373.3 898 400 903C426.7 908 453.3 912.5 480 917C506.7 921.5 533.3 925.7 560 930C586.7 934.3 626.7 940.8 640 943V945H0Z"
        />
        <path
          fill="#ff6a2a"
          fillOpacity="0.105"
          d="M0 878C13.3 881.8 53.3 894.3 80 901C106.7 907.7 133.3 913.3 160 918C186.7 922.7 213.3 925.8 240 929C266.7 932.2 293.3 934.5 320 937C346.7 939.5 386.7 942.8 400 944V945H0Z"
        />
        <path
          fill="url(#wave-middle)"
          d="M480 944C493.3 942.8 533.3 939.2 560 937C586.7 934.8 613.3 933.8 640 931C666.7 928.2 693.3 923.5 720 920C746.7 916.5 773.3 913.5 800 910C826.7 906.5 853.3 902.2 880 899C906.7 895.8 931.7 893.4 960 891C988.3 888.6 1023.3 885.2 1050 884.5C1076.7 883.8 1095 885.2 1120 887C1145 888.8 1173.3 890.5 1200 895C1226.7 899.5 1253.3 907.5 1280 914C1306.7 920.5 1335 928.8 1360 934C1385 939.2 1418.3 943.2 1430 945Z"
        />
        <path
          fill="url(#wave-right)"
          d="M920 943C926.7 942 940 940 960 937C980 934 1013.3 929.5 1040 925C1066.7 920.5 1093.3 915.2 1120 910C1146.7 904.8 1173.3 899.7 1200 894C1226.7 888.3 1253.3 882 1280 876C1306.7 870 1333.3 863.2 1360 858C1386.7 852.8 1413.3 848.3 1440 845C1466.7 841.7 1495 839.4 1520 838C1545 836.6 1564.7 835.2 1590 836.5C1615.3 837.8 1658.3 844.4 1672 846V945H920Z"
        />
      </svg>
    </main>
  )
}

export default App
