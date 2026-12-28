import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Fonts live in app/fonts so the build never has to download them from Google.
const sourceSerif = localFont({
  src: [
    { path: './fonts/source-serif-4-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/source-serif-4-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-source-serif',
  adjustFontFallback: 'Times New Roman',
})

const jetbrainsMono = localFont({
  src: [
    { path: './fonts/jetbrains-mono-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/jetbrains-mono-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-mono',
  adjustFontFallback: false,
})

const dmSans = localFont({
  src: [
    { path: './fonts/dm-sans-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/dm-sans-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/dm-sans-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  title: 'Harmanpreet Singh Sagar | Software Engineer',
  description: 'Software Engineering co-op student at McMaster building flight software, chip-verification tooling, F1 race replays, and AI agents that check their sources.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className={`${sourceSerif.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  // The page is statically prerendered and normally paints in
                  // milliseconds, so the preloader is gated: it only fades in if
                  // loading is still going after SHOW_AFTER. A fast visit removes
                  // pl-active before the CSS animation delay elapses and never
                  // shows anything. MAX_HOLD guarantees it cannot trap anyone.
                  var d = document.documentElement;
                  var SHOW_AFTER = 320, MAX_HOLD = 2500;
                  var t0 = Date.now(), finished = false;
                  d.classList.add('pl-active');
                  var finish = function() {
                    if (finished) return;
                    finished = true;
                    if (Date.now() - t0 >= SHOW_AFTER) {
                      d.classList.add('pl-out');
                      setTimeout(function() {
                        d.classList.remove('pl-active');
                        d.classList.remove('pl-out');
                      }, 320);
                    } else {
                      d.classList.remove('pl-active');
                    }
                  };
                  if (document.readyState === 'complete') finish();
                  else window.addEventListener('load', finish);
                  setTimeout(finish, MAX_HOLD);
                } catch (e) {}
              })();
            `,
          }}
        />
        <div className="preloader" aria-hidden="true">
          <span className="preloader-mark">HS</span>
          <span className="preloader-track" />
        </div>
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  )
}

