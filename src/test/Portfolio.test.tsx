import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import i18n from '../i18n'

import Hero from '../components/sections/Hero'
import Projects from '../components/sections/Projects'
import Skills from '../components/sections/Skills'
import Experience from '../components/sections/Experience'
import LanguageSwitch from '../components/ui/LanguageSwitch'

beforeEach(async () => {
  await i18n.changeLanguage('en')
})

describe('Portfolio', () => {
  it('displays the professional title', () => {
    render(<Hero />)
    expect(screen.getByText('Software Engineering & AI')).toBeInTheDocument()
  })

  it('links to projects', () => {
    render(<Hero />)
    expect(screen.getByRole('link', {
      name: /view projects/i
    })).toHaveAttribute('href', '#projects')
  })

  it('displays professional experience', () => {
    render(<Experience />)
    expect(screen.getByText('Axis Fiduciary Ltd')).toBeInTheDocument()
  })

  it('displays TripPlanner', () => {
    render(<Projects />)
    expect(screen.getByRole('heading', {
      name: 'TripPlanner'
    })).toBeInTheDocument()
  })

  it('filters AI projects', async () => {
    const user = userEvent.setup()
    render(<Projects />)

    await user.click(screen.getByRole('button', {
      name: 'AI'
    }))

    expect(screen.getByText('TripPlanner')).toBeInTheDocument()
  })

  it('expands project details', async () => {
    const user = userEvent.setup()
    render(<Projects />)

    await user.click(screen.getByRole('button', {
      name: /view details/i
    }))

    expect(screen.getByText('Key Features')).toBeInTheDocument()
  })

  it('provides a live demo link', () => {
    render(<Projects />)
    expect(screen.getByRole('link', {
      name: /live demo/i
    })).toHaveAttribute('href', 'https://trip-planner-aoj.pages.dev')
  })

  it('displays technical skills', () => {
    render(<Skills />)
    expect(screen.getByText('Python')).toBeInTheDocument()
  })

  it('searches technical skills', async () => {
    const user = userEvent.setup()
    render(<Skills />)

    await user.type(screen.getByRole('searchbox'), 'Python')

    expect(screen.getByText('Python')).toBeInTheDocument()
    expect(screen.queryByText('Java')).not.toBeInTheDocument()
  })

  it('handles empty search results', async () => {
    const user = userEvent.setup()
    render(<Skills />)

    await user.type(screen.getByRole('searchbox'), 'unknowntechnology')

    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('switches to French', async () => {
    const user = userEvent.setup()

    render(
      <>
        <LanguageSwitch />
        <Hero />
      </>
    )

    await user.click(screen.getByRole('button', {
      name: 'Passer en français'
    }))

    expect(await screen.findByText('Génie logiciel et IA')).toBeInTheDocument()
  })
})
