'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import 'leaflet/dist/leaflet.css'
import Link from 'next/link'
import { MapPin, Navigation, Search, X, ChevronRight } from 'lucide-react'
import type { Restaurant } from '@/data/restaurants'
import { suburbLabels } from '@/data/restaurants'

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

function makePinIcon(leaflet: typeof import('leaflet'), selected = false) {
  const size = selected ? 44 : 36
  const border = selected ? 4 : 3
  const bg = selected ? '#c80d0d' : '#ed1515'
  const fontSize = selected ? 16 : 13
  const shadow = selected ? '0 4px 16px rgba(0,0,0,0.5)' : '0 2px 8px rgba(0,0,0,0.3)'
  return leaflet.divIcon({
    html: `<div style="width:${size}px;height:${size}px;background:${bg};border:${border}px solid white;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:${shadow};display:flex;align-items:center;justify-content:center;"><span style="transform:rotate(45deg);font-size:${fontSize}px">🍜</span></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -(size + 4)],
    className: '',
  })
}

function makeUserIcon(leaflet: typeof import('leaflet')) {
  return leaflet.divIcon({
    html: `<div style="width:16px;height:16px;background:#3b82f6;border:3px solid white;border-radius:50%;box-shadow:0 0 0 4px rgba(59,130,246,0.25);"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    className: '',
  })
}

function popupHtml(r: Restaurant) {
  const halal = r.isHalal
    ? `<span style="background:#dcfce7;color:#166534;font-size:11px;padding:2px 7px;border-radius:999px;font-weight:600;">✓ Halal</span>`
    : ''
  return `<div style="font-family:Inter,system-ui,sans-serif;min-width:190px;">
    <div style="font-weight:700;font-size:14px;color:#3d2314;margin-bottom:2px;">${r.name}</div>
    <div style="font-size:11px;color:#9ca3af;margin-bottom:8px;">${r.address}</div>
    <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;">
      <span style="background:#f3f4f6;color:#374151;font-size:11px;padding:2px 7px;border-radius:999px;font-weight:600;">${r.priceRange}</span>
      ${halal}
    </div>
    <a href="/restaurants/${r.id}" style="display:block;text-align:center;background:#ed1515;color:white;padding:7px 12px;border-radius:999px;font-size:12px;font-weight:600;text-decoration:none;">View Restaurant →</a>
  </div>`
}

function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

const SUBURB_CENTROIDS: Record<string, [number, number]> = {
  'melbourne cbd': [-37.8136, 144.9631],
  'cbd': [-37.8136, 144.9631],
  'richmond': [-37.8233, 144.9937],
  'fitzroy': [-37.7985, 144.9793],
  'footscray': [-37.8003, 144.8996],
  'box hill': [-37.8195, 145.1228],
  'box-hill': [-37.8195, 145.1228],
  'glen waverley': [-37.8793, 145.1631],
  'glen-waverley': [-37.8793, 145.1631],
  'springvale': [-37.9500, 145.1500],
  'clayton': [-37.9140, 145.1240],
  'city': [-37.8136, 144.9631],
}

interface Props {
  restaurants: Restaurant[]
}

export function FullMap({ restaurants }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<import('leaflet').Map | null>(null)
  const markersRef = useRef<Map<string, import('leaflet').Marker>>(new Map())
  const userMarkerRef = useRef<import('leaflet').Marker | null>(null)
  const userCircleRef = useRef<import('leaflet').Circle | null>(null)
  // Track whether the map DOM has been fully measured
  const mapReadyRef = useRef(false)

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null)
  const [locationLoading, setLocationLoading] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [locationSearch, setLocationSearch] = useState('')
  const [radiusKm, setRadiusKm] = useState(5)
  const [filterNearby, setFilterNearby] = useState(false)
  const [halalOnly, setHalalOnly] = useState(false)

  const displayed = restaurants.filter(r => {
    if (halalOnly && !r.isHalal) return false
    if (filterNearby && userLocation) {
      return distanceKm(userLocation[0], userLocation[1], r.coords.lat, r.coords.lng) <= radiusKm
    }
    return true
  })

  const selectedRestaurant = displayed.find(r => r.id === selectedId) ?? null

  // Single effect: init map + add all pins inside the RAF so size is known
  useEffect(() => {
    const leaflet = getLeaflet()
    if (!leaflet || !containerRef.current || mapRef.current) return

    const map = leaflet.map(containerRef.current, {
      center: [-37.8136, 144.9631],
      zoom: 11,
      zoomControl: true,
      scrollWheelZoom: true,
    })
    mapRef.current = map

    leaflet.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles courtesy of <a href="https://hot.openstreetmap.org/">HOT</a>',
      maxZoom: 19,
    }).addTo(map)

    map.on('click', () => setSelectedId(null))

    // After React paints: measure size, add all pins, fit bounds
    requestAnimationFrame(() => {
      map.invalidateSize()
      mapReadyRef.current = true

      restaurants.forEach(r => {
        if (markersRef.current.has(r.id)) return
        const marker = leaflet.marker([r.coords.lat, r.coords.lng], {
          icon: makePinIcon(leaflet, false),
        })
          .bindPopup(popupHtml(r), { maxWidth: 240 })
          .addTo(map)
          .on('click', (e) => {
            e.originalEvent.stopPropagation()
            setSelectedId(r.id)
          })
        markersRef.current.set(r.id, marker)
      })

      if (restaurants.length > 0) {
        const bounds = leaflet.latLngBounds(restaurants.map(r => [r.coords.lat, r.coords.lng]))
        map.fitBounds(bounds, { padding: [60, 60], maxZoom: 13 })
      }
    })

    return () => {
      map.remove()
      mapRef.current = null
      mapReadyRef.current = false
      markersRef.current.clear()
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Update marker icons when selection changes, open popup
  useEffect(() => {
    const leaflet = getLeaflet()
    if (!leaflet || !mapReadyRef.current) return
    markersRef.current.forEach((marker, id) => {
      marker.setIcon(makePinIcon(leaflet, id === selectedId))
      if (id === selectedId) {
        marker.openPopup()
        mapRef.current?.panTo(marker.getLatLng(), { animate: true, duration: 0.4 })
      }
    })
    if (!selectedId) {
      mapRef.current?.closePopup()
    }
  }, [selectedId])

  // Sync markers when filter changes (add/remove pins)
  useEffect(() => {
    const leaflet = getLeaflet()
    const map = mapRef.current
    if (!leaflet || !map || !mapReadyRef.current) return

    // Remove pins not in displayed
    markersRef.current.forEach((marker, id) => {
      if (!displayed.find(r => r.id === id)) {
        marker.remove()
        markersRef.current.delete(id)
      }
    })

    // Add pins newly in displayed
    displayed.forEach(r => {
      if (markersRef.current.has(r.id)) return
      const marker = leaflet.marker([r.coords.lat, r.coords.lng], {
        icon: makePinIcon(leaflet, r.id === selectedId),
      })
        .bindPopup(popupHtml(r), { maxWidth: 240 })
        .addTo(map)
        .on('click', (e) => {
          e.originalEvent.stopPropagation()
          setSelectedId(r.id)
        })
      markersRef.current.set(r.id, marker)
    })

    if (displayed.length > 0) {
      const bounds = leaflet.latLngBounds(displayed.map(r => [r.coords.lat, r.coords.lng]))
      map.fitBounds(bounds, { padding: [60, 60], maxZoom: 13 })
    }
  }, [halalOnly, filterNearby, radiusKm]) // eslint-disable-line react-hooks/exhaustive-deps

  // User location marker + radius circle
  useEffect(() => {
    const leaflet = getLeaflet()
    const map = mapRef.current
    if (!leaflet || !map) return

    userMarkerRef.current?.remove()
    userCircleRef.current?.remove()

    if (userLocation) {
      userMarkerRef.current = leaflet.marker(userLocation, { icon: makeUserIcon(leaflet) })
        .addTo(map)
        .bindTooltip('You are here', { permanent: false })

      userCircleRef.current = leaflet.circle(userLocation, {
        radius: radiusKm * 1000,
        color: '#3b82f6',
        fillColor: '#3b82f6',
        fillOpacity: 0.07,
        weight: 1.5,
        dashArray: '6 4',
      }).addTo(map)
    }
  }, [userLocation, radiusKm])

  const requestUserLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation not supported by your browser')
      return
    }
    setLocationLoading(true)
    setLocationError(null)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords: [number, number] = [pos.coords.latitude, pos.coords.longitude]
        setUserLocation(coords)
        setFilterNearby(true)
        setLocationLoading(false)
        mapRef.current?.flyTo(coords, 13, { animate: true, duration: 1 })
      },
      () => {
        setLocationError('Could not get your location. Allow location access lah!')
        setLocationLoading(false)
      }
    )
  }, [])

  const handleLocationSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const q = locationSearch.trim().toLowerCase()
    if (!q) return
    const match = Object.entries(SUBURB_CENTROIDS).find(([key]) => key.includes(q) || q.includes(key))
    if (match) {
      const coords: [number, number] = match[1]
      setUserLocation(coords)
      setFilterNearby(true)
      mapRef.current?.flyTo(coords, 14, { animate: true, duration: 0.8 })
      setLocationSearch('')
      setLocationError(null)
    } else {
      setLocationError(`Can't find "${locationSearch}" — try a Melbourne suburb name`)
    }
  }

  return (
    <div className="flex flex-col lg:flex-row gap-0" style={{ height: '100%', minHeight: '500px' }}>
      {/* Sidebar */}
      <div className="lg:w-72 xl:w-80 flex-shrink-0 bg-white border-r border-gray-100 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-100 space-y-3">
          {/* Suburb search */}
          <form onSubmit={handleLocationSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={locationSearch}
                onChange={e => { setLocationSearch(e.target.value); setLocationError(null) }}
                placeholder="Search suburb (e.g. Fitzroy)"
                className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-chili-400 bg-gray-50"
              />
            </div>
            <button type="submit" className="px-3 py-2.5 bg-chili-600 text-white rounded-xl text-sm font-semibold hover:bg-chili-700 transition-colors">
              Go
            </button>
          </form>

          {/* Near Me */}
          <button
            onClick={requestUserLocation}
            disabled={locationLoading}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-colors border-2 ${
              userLocation && filterNearby
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-blue-600 border-blue-200 hover:bg-blue-50'
            }`}
          >
            <Navigation className={`w-4 h-4 ${locationLoading ? 'animate-spin' : ''}`} />
            {locationLoading ? 'Getting location…' : userLocation && filterNearby ? '📍 Showing nearby' : 'Near Me'}
          </button>

          {locationError && (
            <p className="text-xs text-chili-600 bg-chili-50 rounded-lg px-3 py-2">{locationError}</p>
          )}

          {/* Radius slider */}
          {userLocation && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-600">Radius: {radiusKm} km</span>
                <button onClick={() => { setFilterNearby(false); setUserLocation(null) }}
                  className="text-xs text-gray-400 hover:text-chili-600 flex items-center gap-0.5">
                  <X className="w-3 h-3" /> Clear
                </button>
              </div>
              <input type="range" min={1} max={20} step={1} value={radiusKm}
                onChange={e => setRadiusKm(Number(e.target.value))}
                className="w-full accent-chili-600" />
              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input type="checkbox" checked={filterNearby} onChange={e => setFilterNearby(e.target.checked)} className="w-4 h-4 accent-chili-600" />
                <span className="text-xs text-gray-700">Only show within radius</span>
              </label>
            </div>
          )}

          {/* Halal */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={halalOnly} onChange={e => setHalalOnly(e.target.checked)} className="w-4 h-4 accent-chili-600" />
            <span className="text-sm text-gray-700">✓ Halal only</span>
          </label>

          <p className="text-xs text-gray-400">
            <span className="font-semibold text-kopi">{displayed.length}</span> of {restaurants.length} restaurants shown
          </p>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
          {displayed.length === 0 ? (
            <div className="text-center py-10 px-4">
              <div className="text-3xl mb-2">🗺️</div>
              <p className="text-sm text-gray-500">No restaurants here lah. Try widening the radius.</p>
            </div>
          ) : (
            displayed.map(r => {
              const dist = userLocation
                ? distanceKm(userLocation[0], userLocation[1], r.coords.lat, r.coords.lng)
                : null
              const isSelected = r.id === selectedId
              return (
                <button key={r.id}
                  onClick={() => setSelectedId(isSelected ? null : r.id)}
                  className={`w-full text-left px-4 py-3 transition-colors ${isSelected ? 'bg-chili-50 border-l-2 border-l-chili-500' : 'hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg flex-shrink-0">🍜</span>
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-semibold truncate ${isSelected ? 'text-chili-700' : 'text-kopi'}`}>{r.name}</div>
                      <div className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">{suburbLabels[r.suburb]}</span>
                        {dist !== null && <span className="text-blue-500 font-medium flex-shrink-0">· {dist.toFixed(1)} km</span>}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-xs text-gray-400">{r.priceRange}</span>
                        {r.isHalal && <span className="text-xs bg-pandan-100 text-pandan-700 px-1.5 py-0.5 rounded-full">Halal</span>}
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-chili-500' : 'text-gray-200'}`} />
                  </div>
                </button>
              )
            })
          )}
        </div>

        {/* Selected panel */}
        {selectedRestaurant && (
          <div className="border-t border-gray-200 p-4 bg-white shadow-[0_-4px_12px_rgba(0,0,0,0.07)]">
            <div className="flex justify-between items-start mb-1">
              <div className="font-bold text-kopi text-sm">{selectedRestaurant.name}</div>
              <button onClick={() => setSelectedId(null)} className="text-gray-300 hover:text-gray-500 p-0.5">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs text-gray-400 mb-3">{selectedRestaurant.address}</div>
            <div className="flex gap-2 mb-3">
              {selectedRestaurant.isHalal && <span className="text-xs bg-pandan-100 text-pandan-700 px-2 py-0.5 rounded-full font-medium">✓ Halal</span>}
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full font-medium">{selectedRestaurant.priceRange}</span>
            </div>
            <Link href={`/restaurants/${selectedRestaurant.id}`}
              className="block w-full text-center bg-chili-600 hover:bg-chili-700 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors">
              View Full Details →
            </Link>
          </div>
        )}
      </div>

      {/* Map canvas */}
      <div ref={containerRef} style={{ flex: 1, minHeight: '400px' }} />
    </div>
  )
}
