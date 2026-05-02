import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Course Engagement Heatmap — See Where Students Drop Off',
  description: 'Visual heatmaps showing exactly where students pause, rewind, or quit in your video courses. Built for Teachable and Thinkific creators.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8cb7fdf1-7dd2-4407-99e7-9faed9d9e507"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
