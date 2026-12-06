import indexHtml from '../../index.html?raw'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  render,
  screen,
  fireEvent,
  act,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import i18n from '../i18n'

import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Contact from '../components/sections/Contact'
import DeveloperLaptop from '../components/ui/DeveloperLaptop'
import { profile } from '../data/profile'

beforeEach(async () => {
  localStorage.clear()
  await i18n.changeLanguage('en')
})

describe('Navigation', () => {
  it('displays navigation links', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', {
      name: 'Projects'
    })).toHaveAttribute('href', '#projects')
  })

  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup()

    render(<Navbar />)

    const menu = screen.getByRole('button', {
      name: 'Navigation menu'
    })

    expect(menu).toHaveAttribute('aria-expanded', 'false')

    await user.click(menu)
    expect(menu).toHaveAttribute('aria-expanded', 'true')

    await user.click(menu)
    expect(menu).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile menu after selecting a link', async () => {
    const user = userEvent.setup()

    render(<Navbar />)

    const menu = screen.getByRole('button', {
      name: 'Navigation menu'
    })

    await user.click(menu)

    const links = screen.getAllByRole('link', {
      name: 'Projects'
    })

    await user.click(links[links.length - 1])

    expect(menu).toHaveAttribute('aria-expanded', 'false')
  })

  it('does not display a theme toggle', () => {
    render(<Navbar />)

    expect(screen.queryByRole('button', {
      name: 'Change theme'
    })).not.toBeInTheDocument()
  })

  it('translates navigation into French', async () => {
    await i18n.changeLanguage('fr')

    render(<Navbar />)

    expect(screen.getByText('Projets')).toBeInTheDocument()

    expect(screen.getByRole('button', {
      name: 'Menu de navigation'
    })).toBeInTheDocument()
  })
})

describe('Dark mode', () => {
  it('configures dark mode in the HTML document', () => {
    const html = new DOMParser().parseFromString(
      indexHtml,
      'text/html'
    )

    expect(html.documentElement.classList.contains('dark')).toBe(true)
  })
})

describe('Footer', () => {
  it('displays the profile name', () => {
    render(<Footer />)

    expect(screen.getByText(profile.name)).toBeInTheDocument()
  })

  it('links back to the top', () => {
    render(<Footer />)

    expect(screen.getByRole('link', {
      name: /back to top/i
    })).toHaveAttribute('href', '#home')
  })

  it('displays the current copyright year', () => {
    render(<Footer />)

    expect(screen.getByText(
      new RegExp(String(new Date().getFullYear()))
    )).toBeInTheDocument()
  })
})

describe('Contact', () => {
  it('displays the contact heading', () => {
    render(<Contact />)

    expect(screen.getByRole('heading', {
      name: "Let's Connect"
    })).toBeInTheDocument()
  })

  it('provides the GitHub link', () => {
    render(<Contact />)

    expect(screen.getByRole('link', {
      name: /github/i
    })).toHaveAttribute('href', profile.github)
  })

  it('provides the LinkedIn link', () => {
    render(<Contact />)

    expect(screen.getByRole('link', {
      name: /linkedin/i
    })).toHaveAttribute('href', profile.linkedin)
  })
})

describe('Developer laptop', () => {
  it('displays the interests badge', () => {
    render(<DeveloperLaptop />)

    expect(screen.getByText(
      'AI · SOFTWARE · CLOUD'
    )).toBeInTheDocument()
  })

  it('translates the interests badge', async () => {
    await i18n.changeLanguage('fr')

    render(<DeveloperLaptop />)

    expect(screen.getByText(
      'IA · LOGICIEL · CLOUD'
    )).toBeInTheDocument()
  })

  it('responds to pointer movement', () => {
    const { container } = render(<DeveloperLaptop />)

    const laptop = container.querySelector<HTMLElement>(
      '.developer-visual'
    )!

    vi.spyOn(laptop, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      right: 400,
      bottom: 400,
      width: 400,
      height: 400,
      toJSON: () => ({}),
    })

    fireEvent.pointerMove(laptop, {
      clientX: 300,
      clientY: 100,
    })

    expect(laptop.style.getPropertyValue('--rotate-x'))
      .not.toBe('')

    fireEvent.pointerLeave(laptop)

    expect(laptop.style.getPropertyValue('--rotate-x'))
      .toBe('0deg')

    expect(laptop.style.getPropertyValue('--rotate-y'))
      .toBe('0deg')
  })

  it('animates the code typing', () => {
    vi.useFakeTimers()

    try {
      const { container, unmount } = render(<DeveloperLaptop />)

      act(() => {
        vi.advanceTimersByTime(1000)
      })

      expect(container.querySelector('.laptop-code'))
        .toHaveTextContent('const developer')

      unmount()
    } finally {
      vi.useRealTimers()
    }
  })
})
