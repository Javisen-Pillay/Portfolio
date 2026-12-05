import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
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

function getProjectCard(name: string) {
  const heading = screen.getByRole('heading', { name })
  const card = heading.closest('article')

  if (!card) {
    throw new Error(`Project card not found: ${name}`)
  }

  return within(card)
}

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

  it('displays Papertrail', () => {
    render(<Projects />)
    expect(screen.getByRole('heading', {
      name: 'Papertrail'
    })).toBeInTheDocument()
  })

  it('filters AI projects', async () => {
    const user = userEvent.setup()
    render(<Projects />)

    await user.click(screen.getByRole('button', {
      name: 'AI'
    }))

    expect(screen.getByText('TripPlanner')).toBeInTheDocument()
    expect(screen.getByText('Papertrail')).toBeInTheDocument()
  })

  it('filters machine learning projects', async () => {
    const user = userEvent.setup()
    render(<Projects />)

    await user.click(screen.getByRole('button', {
      name: 'Machine Learning'
    }))

    expect(screen.getByText('Papertrail')).toBeInTheDocument()
    expect(screen.queryByText('TripPlanner')).not.toBeInTheDocument()
  })

  it('expands project details', async () => {
    const user = userEvent.setup()
    render(<Projects />)

    const card = getProjectCard('TripPlanner')

    await user.click(card.getByRole('button', {
      name: /view details/i
    }))

    expect(card.getByText('Key Features')).toBeInTheDocument()
  })

  it('expands Papertrail project details', async () => {
    const user = userEvent.setup()
    render(<Projects />)

    const card = getProjectCard('Papertrail')

    await user.click(card.getByRole('button', {
      name: /view details/i
    }))

    expect(card.getByText('Key Features')).toBeInTheDocument()

    expect(
      card.getByText('DistilBERT fine-tuning with LoRA')
    ).toBeInTheDocument()
  })

  it('provides a live demo link', () => {
    render(<Projects />)

    expect(getProjectCard('TripPlanner').getByRole('link', {
      name: /live demo/i
    })).toHaveAttribute(
      'href',
      'https://trip-planner-aoj.pages.dev'
    )
  })

  it('provides the Papertrail live demo link', () => {
    render(<Projects />)

    expect(getProjectCard('Papertrail').getByRole('link', {
      name: /live demo/i
    })).toHaveAttribute(
      'href',
      'https://papertrail-8jt.pages.dev'
    )
  })

  it('displays technical skills', () => {
    render(<Skills />)
    expect(screen.getByText('Python')).toBeInTheDocument()
  })

  it('displays machine learning and MLOps skills', () => {
    render(<Skills />)

    const skills = [
      'PyTorch',
      'Scikit-learn',
      'Hugging Face',
      'DistilBERT',
      'LoRA',
      'MLflow',
      'DVC',
      'Optuna',
      'Tesseract OCR',
      'Pandas',
      'NumPy',
    ]

    for (const skill of skills) {
      expect(screen.getByText(skill)).toBeInTheDocument()
    }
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

    await user.type(
      screen.getByRole('searchbox'),
      'unknowntechnology'
    )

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

    expect(
      await screen.findByText('Génie logiciel et IA')
    ).toBeInTheDocument()
  })

  it('displays Papertrail in French', async () => {
    await i18n.changeLanguage('fr')

    const user = userEvent.setup()
    render(<Projects />)

    const card = getProjectCard('Papertrail')

    expect(
      card.getByText(/Une plateforme intelligente de classification documentaire/)
    ).toBeInTheDocument()

    await user.click(card.getByRole('button', {
      name: 'Voir les détails'
    }))

    expect(
      card.getByText('Adaptation de DistilBERT avec LoRA')
    ).toBeInTheDocument()
  })
})
