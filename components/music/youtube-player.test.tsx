import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { YouTubePlayer } from './youtube-player'

const EMBED = 'https://www.youtube-nocookie.com/embed/4BiFoDGr-f8?autoplay=1&rel=0'

describe('YouTubePlayer', () => {
  it('shows only a play button until pressed, so YouTube loads nothing', () => {
    const { container } = render(<YouTubePlayer title="Ophelia" embedUrl={EMBED} />)
    expect(screen.getByRole('button', { name: 'Play Ophelia' })).toBeInTheDocument()
    expect(container.querySelector('iframe')).toBeNull()
  })

  it('swaps in the player when pressed and moves focus to it', async () => {
    render(<YouTubePlayer title="Ophelia" embedUrl={EMBED} />)
    await userEvent.click(screen.getByRole('button', { name: 'Play Ophelia' }))
    const frame = screen.getByTitle('Ophelia (YouTube video player)')
    expect(frame).toHaveAttribute('src', EMBED)
    expect(frame).toHaveFocus()
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('starts from the keyboard too', async () => {
    render(<YouTubePlayer title="Ophelia" embedUrl={EMBED} />)
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    expect(screen.getByTitle('Ophelia (YouTube video player)')).toBeInTheDocument()
  })

  it('shows the thumbnail as decoration, or the fallback poster without one', () => {
    const { container, rerender } = render(
      <YouTubePlayer title="Ophelia" embedUrl={EMBED} thumbnail="https://i.ytimg.com/vi/4BiFoDGr-f8/hqdefault.jpg" />,
    )
    expect(container.querySelector('img')).toHaveAttribute('alt', '')

    rerender(<YouTubePlayer title="Latest uploads" embedUrl={EMBED} poster={<span>Newest first</span>} />)
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByText('Newest first')).toBeInTheDocument()
  })
})
