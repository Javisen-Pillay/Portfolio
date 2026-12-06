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

  it('displays machine learning and MLOps skills', async () => {
    const user = userEvent.setup()
    render(<Skills />)

    const aiButton = screen.getByRole('button', {
      name: 'AI & ML'
    })

    await user.click(aiButton)

    expect(aiButton).toHaveAttribute('aria-pressed', 'true')

    for (const skill of [
      'PyTorch',
      'Scikit-learn',
      'Hugging Face',
      'LangGraph',
      'LoRA'
    ]) {
      expect(screen.getByText(skill)).toBeInTheDocument()
    }

    const mlopsButton = screen.getByRole('button', {
      name: 'MLOps & Testing'
    })

    await user.click(mlopsButton)

    expect(mlopsButton).toHaveAttribute('aria-pressed', 'true')
    expect(aiButton).toHaveAttribute('aria-pressed', 'false')

    for (const skill of [
      'MLflow',
      'DVC',
      'Optuna',
      'DeepEval'
    ]) {
      expect(screen.getByText(skill)).toBeInTheDocument()
    }

    expect(screen.queryByText('PyTorch')).not.toBeInTheDocument()
  })

  it('displays skills without a search bar', () => {
    render(<Skills />)

    expect(
      screen.queryByRole('searchbox')
    ).not.toBeInTheDocument()

    expect(screen.getByText('Python')).toBeInTheDocument()
    expect(screen.getByText('Java')).toBeInTheDocument()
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


  it('displays both projects without filters', () => {
    render(<Projects />)

    expect(getProjectCard('TripPlanner')).toBeDefined()
    expect(getProjectCard('Papertrail')).toBeDefined()

    expect(screen.queryByRole('button', {
      name: 'AI'
    })).not.toBeInTheDocument()
  })

  it('displays projects without expandable details', () => {
    render(<Projects />)

    expect(screen.queryByRole('button', {
      name: /view details/i
    })).not.toBeInTheDocument()
  })

  it('provides source code links for both projects', () => {
    render(<Projects />)

    expect(getProjectCard('TripPlanner').getByRole('link', {
      name: /source code/i
    })).toHaveAttribute(
      'href',
      'https://github.com/Javisen-Pillay/trip-planner'
    )

    expect(getProjectCard('Papertrail').getByRole('link', {
      name: /source code/i
    })).toHaveAttribute(
      'href',
      'https://github.com/Javisen-Pillay/-Papertrail'
    )
  })

  it('displays Papertrail in French', async () => {
    await i18n.changeLanguage('fr')
    render(<Projects />)

    const card = getProjectCard('Papertrail')

    expect(card.getByText(
      /Une plateforme intelligente de classification documentaire/
    )).toBeInTheDocument()

    expect(card.getByRole('link', {
      name: 'Code source'
    })).toBeInTheDocument()

    expect(card.getByRole('link', {
      name: 'Démo en ligne'
    })).toBeInTheDocument()
  })

})
