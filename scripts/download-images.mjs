import https from 'https'
import http from 'http'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dest = path.join(__dirname, '..', 'public', 'restaurants')

fs.mkdirSync(dest, { recursive: true })

const images = [
  // Real restaurant photos
  { url: 'http://mamak.com.au/images/content/_hero/home_dining_room_full.jpg', file: 'mamak.jpg' },
  { url: 'http://mamak.com.au/images/content/_hero/356/home_-roti_flipper.jpg', file: 'mamak-roti.jpg' },
  { url: 'https://www.laksaking.com.au/wp-content/uploads/Laksa-King-Kitchen-2-2-Curry-Laksa-083_HR-1-600x400.webp', file: 'laksa-king-flemington.webp' },
  { url: 'https://www.laksaking.com.au/wp-content/uploads/Laksa-King-Kitchen-2-2-Curry-Laksa-109_HR-600x400.webp', file: 'laksa-king-flemington-2.webp' },
  { url: 'https://www.laksaking.com.au/wp-content/uploads/Laksa-King-Kitchen-2-1-Noodle-Rice-060_HR-600x400.webp', file: 'laksa-king-glen-waverley.webp' },
  { url: 'https://www.laksaking.com.au/wp-content/uploads/Laksa-King-Kitchen-1-2-Bigger-Plates-068_HR-600x400.webp', file: 'laksa-king-glen-waverley-2.webp' },
  { url: 'https://rotibar.com.au/wp-content/uploads/2026/07/29.png', file: 'roti-bar.png' },
  { url: 'https://rotibar.com.au/wp-content/uploads/2026/07/30.png', file: 'roti-bar-2.png' },
  { url: 'https://static.wixstatic.com/media/cf3356_43aaf4fbfa48451fa1d59dc3f76d7485~mv2.jpg/v1/crop/x_0,y_40,w_2683,h_2683/fill/w_800,h_600,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/kantan%20outside_edited.jpg', file: 'kantan.jpg' },
  { url: 'https://klbungaraya.com.au/images/dish3.jpg', file: 'kl-bunga-raya.jpg' },
  { url: 'https://klbungaraya.com.au/images/dish1.jpg', file: 'kl-bunga-raya-2.jpg' },
  // Unsplash images for the rest
  { url: 'https://images.unsplash.com/photo-1770966485209-e20d97337f1a?w=800&q=80', file: 'nasi-lemak-house.jpg' },
  { url: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=800&q=80', file: 'laksa-house-118.jpg' },
  { url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80', file: 'penang-road.jpg' },
  { url: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=800&q=80', file: 'laksa-garden.jpg' },
  { url: 'https://images.unsplash.com/photo-1787561582373-db063805fd11?w=800&q=80', file: 'nasi-kandar-brunswick.jpg' },
  { url: 'https://images.unsplash.com/photo-1747493397738-56bfe5aa1d7b?w=800&q=80', file: 'jalan-alor-mitcham.jpg' },
  { url: 'https://images.unsplash.com/photo-1773023037647-fdbf575eef8d?w=800&q=80', file: 'jalan-alor-ferntree-gully.jpg' },
  { url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80', file: 'nasi-kandar-springvale.jpg' },
  { url: 'https://images.unsplash.com/photo-1771573754093-376c871475a6?w=800&q=80', file: 'chan-kee-bkt.jpg' },
  { url: 'https://images.unsplash.com/photo-1770966485209-e20d97337f1a?w=800&q=80', file: 'lemak-boy.jpg' },
  { url: 'https://images.unsplash.com/photo-1759892984793-072f8ecac014?w=800&q=80', file: 'matt-malaysian.jpg' },
  { url: 'https://images.unsplash.com/photo-1787329682500-04fa551dde92?w=800&q=80', file: 'hainan-chicken.jpg' },
  { url: 'https://images.unsplash.com/photo-1785310106550-70bdefc15917?w=800&q=80', file: 'nan-yang-kopitiam.jpg' },
  { url: 'https://images.unsplash.com/photo-1787561561485-e4bcc59aa60e?w=800&q=80', file: 'lulus-cbd.jpg' },
  { url: 'https://images.unsplash.com/photo-1786099526800-0b44e28d2baf?w=800&q=80', file: 'lulus-chadstone.jpg' },
  { url: 'https://images.unsplash.com/photo-1747493397717-f731d28655e0?w=800&q=80', file: 'kakilang-cbd.jpg' },
  { url: 'https://images.unsplash.com/photo-1757469878125-81a39eeab561?w=800&q=80', file: 'kakilang-balwyn.jpg' },
]

function download(url, filepath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath)
    const client = url.startsWith('https') ? https : http
    client.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close()
        fs.unlinkSync(filepath)
        return download(res.headers.location, filepath).then(resolve).catch(reject)
      }
      if (res.statusCode !== 200) {
        file.close()
        fs.unlinkSync(filepath)
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`))
      }
      res.pipe(file)
      file.on('finish', () => file.close(resolve))
      file.on('error', err => { fs.unlinkSync(filepath); reject(err) })
    }).on('error', err => { fs.unlinkSync(filepath); reject(err) })
  })
}

let ok = 0, fail = 0
for (const img of images) {
  const filepath = path.join(dest, img.file)
  if (fs.existsSync(filepath) && fs.statSync(filepath).size > 1000) {
    console.log(`  skip  ${img.file} (already exists)`)
    ok++
    continue
  }
  try {
    await download(img.url, filepath)
    const size = Math.round(fs.statSync(filepath).size / 1024)
    console.log(`  ✓  ${img.file} (${size} KB)`)
    ok++
  } catch (e) {
    console.log(`  ✗  ${img.file} — ${e.message}`)
    fail++
  }
}
console.log(`\nDone: ${ok} downloaded, ${fail} failed`)
