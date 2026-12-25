'use client'

import { useEffect, useRef } from 'react'
import 'leaflet/dist/leaflet.css'
import type { Restaurant } from '@/data/restaurants'

let L: typeof import('leaflet') | null = null

function getLeaflet() {
  if (typeof window === 'undefined') return null
  if (!L) {
    const loaded = require('leaflet') as typeof import('leaflet')
    delete (loaded.Icon.Default.prototype as any)._getIconUrl
    loaded.Icon.Default.mergeOptions({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    })
    L = loaded
  }
  return L
}

function makeIcon(leaflet: typeof import('leaflet'), isHighlighted = false) {
  return leaflet.divIcon({
    html: `
      <div style="
        width:36px;height:36px;
        background:${isHighlighted ? '#c80d0d' : '#ed1515'};
        border:3px solid white;
        border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);
        box-shadow:0 2px 8px rgba(0,0,0,0.35);
        display:flex;align-items:center;justify-content:center;
      ">
        <span style="transform:rotate(45deg);font-size:14px;">🍜</span>
      </div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -38],
    className: '',
  })
}

function popupHtml(r: Restaurant) {
  const halal = r.isHalal
    ? '<span style="background:#dcfce7;color:#166534;font-size:11px;padding:2px 7px;border-radius:999px;font-weight:600;">✓ Halal</span>'
    : ''
  return `
    <div style="font-family:Inter,system-ui,sans-serif;min-width:200px;max-width:240px;">
      <div style="font-weight:700;font-size:14px;margin-bottom:3px;color:#3d2314;">${r.name}</div>
      <div style="font-size:12px;color:#6b7280;margin-bottom:6px;">${r.address}</div>
      ${halal ? `<div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;flex-wrap:wrap;">${halal}</div>` : ''}
      <a href="/restaurants/${r.id}"
        style="display:block;text-align:center;background:#ed1515;color:white;padding:7px 12px;border-radius:999px;font-size:12px;font-weight:600;text-decoration:none;">
        View Restaurant →
      </a>
    </div>`
}

interface Props {
  restaurants: Restaurant[]
  highlightId?: string
  height?: string
  zoom?: number
  center?: [number, number]
  className?: string
}

export function RestaurantMap({
  restaurants,
  highlightId,
  height = '300px',
  zoom = 16,
  center,
  className = '',
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<import('leaflet').Map | null>(null)

  useEffect(() => {
    const leaflet = getLeaflet()
    if (!leaflet || !containerRef.current) return
    if (mapRef.current) return

    const singleRestaurant = restaurants.length === 1 ? restaurants[0] : null

    const defaultCenter: [number, number] = center ?? (
      singleRestaurant
        ? [singleRestaurant.coords.lat, singleRestaurant.coords.lng]
        : [-37.8136, 144.9631]
    )

    const map = leaflet.map(containerRef.current, {
      center: defaultCenter,
      zoom,
      zoomControl: true,
      scrollWheelZoom: false,
      // Disable drag on mobile to avoid scroll hijack inside page
      dragging: !('ontouchstart' in window),
    })
    mapRef.current = map

    leaflet.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles courtesy of <a href="https://hot.openstreetmap.org/">HOT</a>',
      maxZoom: 19,
    }).addTo(map)

    // After paint: measure, add markers, then open popup
    let popupTimer: ReturnType<typeof setTimeout> | undefined
    const frame = requestAnimationFrame(() => {
      map.invalidateSize()

      let highlightedMarker: import('leaflet').Marker | null = null

      restaurants.forEach(r => {
        const icon = makeIcon(leaflet, r.id === highlightId)
        const marker = leaflet.marker([r.coords.lat, r.coords.lng], { icon })
          .bindPopup(popupHtml(r), { maxWidth: 260 })
          .addTo(map)

        if (r.id === highlightId) {
          highlightedMarker = marker
        }
      })

      // Fit bounds for multi-restaurant, then open popup
      if (restaurants.length > 1 && !center) {
        const bounds = leaflet.latLngBounds(restaurants.map(r => [r.coords.lat, r.coords.lng]))
        map.fitBounds(bounds, { padding: [40, 40] })
      }

      // Open popup after a brief delay so the map has settled
      if (highlightedMarker) {
        popupTimer = setTimeout(() => { (highlightedMarker as import('leaflet').Marker).openPopup() }, 300)
      }
    })

    return () => {
      cancelAnimationFrame(frame)
      if (popupTimer !== undefined) clearTimeout(popupTimer)
      map.remove()
      mapRef.current = null
    }
  }, [restaurants, highlightId, zoom, center])

  return (
    <div
      ref={containerRef}
      style={{ height }}
      className={`w-full rounded-2xl overflow-hidden border border-gray-100 shadow-sm ${className}`}
    />
  )
}
