import { useEffect, useState } from 'react'
import { localize, useLocale } from '../i18n/locale'
import type { Car, ImageAsset } from '../types'

interface CarImageProps { car: Car; className?: string; eager?: boolean }

export function CarImage({ car, className = '', eager = false }: CarImageProps) {
  const { locale, t } = useLocale()
  const [asset, setAsset] = useState<ImageAsset | null>(car.image)
  useEffect(() => setAsset(car.image), [car.image])

  const handleError = () => setAsset((current) => current?.fallback ?? null)

  return (
    <div className={`car-visual ${className}`}>
      {asset ? (
        <img src={asset.src} alt={localize(asset.alt, locale)} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={handleError} style={{ objectPosition: asset.objectPosition }} data-image-kind={asset.kind} />
      ) : (
        <div className="car-placeholder" role="img" aria-label={`${t.imageUnavailable}: ${car.name}`} data-testid="image-fallback">
          <span className="placeholder-year">{car.seasons[0]}</span><span className="placeholder-error">{t.imageUnavailable}</span><span className="placeholder-name">{car.name}</span>
        </div>
      )}
    </div>
  )
}
