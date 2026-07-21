import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { App } from './App'
import { CarImage } from './components/CarImage'
import { carBySlug } from './data/catalog'

function renderRoute(route: string) {
  return render(<MemoryRouter initialEntries={[route]}><App /></MemoryRouter>)
}

describe('archive routes', () => {
  it('navigates from the English team index to a lineage page', async () => {
    renderRoute('/en')
    await userEvent.click(screen.getByRole('link', { name: /Ferrari.*Lineage debut/i }))
    expect(screen.getByRole('heading', { name: 'Ferrari', level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Selected cars' })).toBeInTheDocument()
  })

  it('renders Chinese names and switches language without leaving the current record', async () => {
    renderRoute('/zh/cars/mercedes-w17')
    expect(screen.getByRole('link', { name: /梅赛德斯 Mercedes/ })).toBeInTheDocument()
    expect(screen.getByText(/乔治·拉塞尔 George Russell/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: '切换到英文' }))
    expect(screen.getByRole('heading', { name: 'Mercedes W17' })).toBeInTheDocument()
    expect(screen.getByText('Season in progress')).toBeInTheDocument()
    expect(window.localStorage.getItem('f1-archive-locale')).toBe('en')
  })

  it('renders attribution, sources and adjacent navigation', () => {
    renderRoute('/en/cars/ferrari-f2004')
    expect(screen.getByRole('heading', { name: 'Ferrari F2004', level: 1 })).toBeInTheDocument()
    expect(screen.getByText('Open-license photo')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Sources' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Ferrari 312T/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Ferrari SF-26/ })).toBeInTheDocument()
  })

  it('labels current-season records and their official media rights', () => {
    renderRoute('/en/cars/mercedes-w17')
    expect(screen.getByText('Season in progress')).toBeInTheDocument()
    expect(screen.getByText('Official media image')).toBeInTheDocument()
    expect(screen.getByText('Copyright remains with the original rights holder')).toBeInTheDocument()
    expect(screen.getByText(/As of 21 July 2026/)).toBeInTheDocument()
  })

  it('loads the editorial render after an official image fails, then the designed placeholder', () => {
    const car = carBySlug.get('mercedes-w17')!
    render(<CarImage car={car} />)
    const official = screen.getByRole('img', { name: car.image.alt.en })
    fireEvent.error(official)
    const fallback = screen.getByRole('img', { name: car.image.fallback!.alt.en })
    expect(fallback).toHaveAttribute('src', '/images/editorial/mercedes-w17.webp')
    fireEvent.error(fallback)
    expect(screen.getByTestId('image-fallback')).toBeInTheDocument()
  })

  it('replaces an unavailable image with the bilingual designed fallback', () => {
    const car = carBySlug.get('ferrari-f2004')!
    render(<CarImage car={car} />)
    fireEvent.error(screen.getByRole('img', { name: car.image.alt.en }))
    expect(screen.getByTestId('image-fallback')).toHaveAccessibleName(`Image unavailable: ${car.name}`)
  })
})
