/**
 * Seed test products for Locked - Premium Men's T-Shirts
 * Run with: npx tsx scripts/seed-test-products.ts
 */

import dotenv from 'dotenv'
import * as fs from 'fs'
import * as path from 'path'
import * as Minio from 'minio'
import { getSession, closeDriver } from '../src/lib/db'

dotenv.config({ path: '.env.local' })

const minioClient = new Minio.Client({
  endPoint: process.env.MINIO_ENDPOINT || 'localhost',
  port: parseInt(process.env.MINIO_PORT || '9000'),
  useSSL: false,
  accessKey: process.env.MINIO_ACCESS_KEY || 'locked',
  secretKey: process.env.MINIO_SECRET_KEY || 'locked123',
})

const bucketName = process.env.MINIO_BUCKET_NAME || 'product-images'
const minioUrl = process.env.NEXT_PUBLIC_MINIO_URL || 'http://localhost:9000'

async function uploadImage(filePath: string): Promise<string> {
  const fileName = `${Date.now()}-${path.basename(filePath)}`
  const fileBuffer = fs.readFileSync(filePath)
  const contentType = filePath.endsWith('.webp') ? 'image/webp' : 'image/jpeg'

  await minioClient.putObject(bucketName, fileName, fileBuffer, fileBuffer.length, {
    'Content-Type': contentType,
  })

  return `${minioUrl}/${bucketName}/${fileName}`
}

const testProducts = [
  {
    name: 'Classic Crew Neck - White',
    description: 'Premium 100% cotton crew neck t-shirt designed for everyday comfort. Features a classic fit that\'s perfect for any occasion. Lock in to quality that lasts.',
    brand: 'Locked',
    gender: 'MEN',
    stockPrice: 850,
    retailPrice: 1500,
    sku: 'LK-CRW-001',
    category: 'TSHIRT',
    imageFile: 'lc1.jpg',
    variants: [
      { size: 'S', color: 'White', stockQuantity: 25 },
      { size: 'M', color: 'White', stockQuantity: 30 },
      { size: 'L', color: 'White', stockQuantity: 20 },
      { size: 'XL', color: 'White', stockQuantity: 15 },
      { size: 'XXL', color: 'White', stockQuantity: 10 },
    ],
  },
  {
    name: 'Premium V-Neck - Black',
    description: 'Modern V-neck t-shirt crafted from soft cotton blend fabric. Offers a flattering fit with exceptional comfort. Perfect for layering or wearing alone.',
    brand: 'Locked',
    gender: 'MEN',
    stockPrice: 950,
    retailPrice: 1650,
    sku: 'LK-VNK-002',
    category: 'TSHIRT',
    imageFile: 'lc2.webp',
    variants: [
      { size: 'S', color: 'Black', stockQuantity: 20 },
      { size: 'M', color: 'Black', stockQuantity: 35 },
      { size: 'L', color: 'Black', stockQuantity: 25 },
      { size: 'XL', color: 'Black', stockQuantity: 18 },
      { size: 'XXL', color: 'Black', stockQuantity: 12 },
    ],
  },
  {
    name: 'Slim Fit Crew - Navy',
    description: 'Contemporary slim-fit crew neck in premium cotton. Designed for the modern man who values style and comfort. Features a tailored silhouette that flatters every physique.',
    brand: 'Locked',
    gender: 'MEN',
    stockPrice: 1050,
    retailPrice: 1850,
    sku: 'LK-SLF-003',
    category: 'TSHIRT',
    imageFile: 'lc3.webp',
    variants: [
      { size: 'S', color: 'Navy', stockQuantity: 15 },
      { size: 'M', color: 'Navy', stockQuantity: 25 },
      { size: 'L', color: 'Navy', stockQuantity: 20 },
      { size: 'XL', color: 'Navy', stockQuantity: 15 },
    ],
  },
  {
    name: 'Classic Polo - White',
    description: 'Timeless polo shirt with premium cotton piqué fabric. Features a refined collar and button placket. Perfect for casual Fridays or weekend outings.',
    brand: 'Locked',
    gender: 'MEN',
    stockPrice: 1250,
    retailPrice: 2200,
    sku: 'LK-POL-004',
    category: 'TSHIRT',
    imageFile: 'lc4.webp',
    variants: [
      { size: 'S', color: 'White', stockQuantity: 18 },
      { size: 'M', color: 'White', stockQuantity: 28 },
      { size: 'L', color: 'White', stockQuantity: 22 },
      { size: 'XL', color: 'White', stockQuantity: 15 },
    ],
  },
  {
    name: 'Henley Three-Button - Gray',
    description: 'Classic henley style with three-button placket. Made from soft, breathable cotton blend. Ideal for casual wear with effortless style.',
    brand: 'Locked',
    gender: 'MEN',
    stockPrice: 1100,
    retailPrice: 1950,
    sku: 'LK-HEN-005',
    category: 'TSHIRT',
    imageFile: 'lc1.jpg',
    variants: [
      { size: 'S', color: 'Gray', stockQuantity: 20 },
      { size: 'M', color: 'Gray', stockQuantity: 30 },
      { size: 'L', color: 'Gray', stockQuantity: 25 },
      { size: 'XL', color: 'Gray', stockQuantity: 18 },
      { size: 'XXL', color: 'Gray', stockQuantity: 10 },
    ],
  },
  {
    name: 'Performance Short Sleeve - Black',
    description: 'Athletic performance t-shirt with moisture-wicking technology. Perfect for workouts, sports, or active lifestyles. Lightweight and breathable.',
    brand: 'Locked',
    gender: 'MEN',
    stockPrice: 950,
    retailPrice: 1700,
    sku: 'LK-PER-006',
    category: 'TSHIRT',
    imageFile: 'lc2.webp',
    variants: [
      { size: 'S', color: 'Black', stockQuantity: 22 },
      { size: 'M', color: 'Black', stockQuantity: 32 },
      { size: 'L', color: 'Black', stockQuantity: 28 },
      { size: 'XL', color: 'Black', stockQuantity: 20 },
    ],
  },
  {
    name: 'Long Sleeve Essential - Charcoal',
    description: 'Versatile long sleeve t-shirt for year-round comfort. Made from premium cotton that gets softer with every wash. Perfect for layering or standalone wear.',
    brand: 'Locked',
    gender: 'MEN',
    stockPrice: 1150,
    retailPrice: 2000,
    sku: 'KV-LSV-007',
    category: 'TSHIRT',
    imageFile: 'lc3.webp',
    variants: [
      { size: 'S', color: 'Charcoal', stockQuantity: 15 },
      { size: 'M', color: 'Charcoal', stockQuantity: 25 },
      { size: 'L', color: 'Charcoal', stockQuantity: 20 },
      { size: 'XL', color: 'Charcoal', stockQuantity: 15 },
      { size: 'XXL', color: 'Charcoal', stockQuantity: 8 },
    ],
  },
  {
    name: 'Graphic Print Tee - White',
    description: 'Premium cotton t-shirt with exclusive Locked graphic print. Features a comfortable regular fit and high-quality print that won\'t crack or fade.',
    brand: 'Locked',
    gender: 'MEN',
    stockPrice: 1000,
    retailPrice: 1800,
    sku: 'LK-GRP-008',
    category: 'TSHIRT',
    imageFile: 'lc4.webp',
    variants: [
      { size: 'S', color: 'White', stockQuantity: 18 },
      { size: 'M', color: 'White', stockQuantity: 28 },
      { size: 'L', color: 'White', stockQuantity: 22 },
      { size: 'XL', color: 'White', stockQuantity: 15 },
    ],
  },
  {
    name: 'Pocket Crew - Navy',
    description: 'Classic crew neck with a convenient chest pocket. Made from durable 100% cotton for everyday wear. Combines functionality with timeless style.',
    brand: 'Locked',
    gender: 'MEN',
    stockPrice: 900,
    retailPrice: 1600,
    sku: 'LK-PKT-009',
    category: 'TSHIRT',
    imageFile: 'lc1.jpg',
    variants: [
      { size: 'S', color: 'Navy', stockQuantity: 20 },
      { size: 'M', color: 'Navy', stockQuantity: 30 },
      { size: 'L', color: 'Navy', stockQuantity: 25 },
      { size: 'XL', color: 'Navy', stockQuantity: 18 },
      { size: 'XXL', color: 'Navy', stockQuantity: 12 },
    ],
  },
  {
    name: 'Organic Cotton Essential - White',
    description: 'Sustainable organic cotton t-shirt for the eco-conscious man. Hypoallergenic and incredibly soft against the skin. Certified organic materials.',
    brand: 'Locked',
    gender: 'MEN',
    stockPrice: 1100,
    retailPrice: 1950,
    sku: 'LK-ORG-010',
    category: 'TSHIRT',
    imageFile: 'lc2.webp',
    variants: [
      { size: 'S', color: 'White', stockQuantity: 15 },
      { size: 'M', color: 'White', stockQuantity: 25 },
      { size: 'L', color: 'White', stockQuantity: 20 },
      { size: 'XL', color: 'White', stockQuantity: 15 },
    ],
  },
  {
    name: 'Striped Polo - Navy/White',
    description: 'Classic polo with timeless navy and white stripes. Features premium cotton piqué fabric and a refined collar. Perfect for smart-casual occasions.',
    brand: 'Locked',
    gender: 'MEN',
    stockPrice: 1350,
    retailPrice: 2400,
    sku: 'LK-STP-011',
    category: 'TSHIRT',
    imageFile: 'lc3.webp',
    variants: [
      { size: 'S', color: 'Navy/White', stockQuantity: 12 },
      { size: 'M', color: 'Navy/White', stockQuantity: 22 },
      { size: 'L', color: 'Navy/White', stockQuantity: 18 },
      { size: 'XL', color: 'Navy/White', stockQuantity: 12 },
    ],
  },
  {
    name: 'Relaxed Fit Weekend - Gray',
    description: 'Comfortable relaxed-fit t-shirt for laid-back weekends. Made from soft tri-blend fabric for ultimate comfort. Lock in to relaxation.',
    brand: 'Locked',
    gender: 'MEN',
    stockPrice: 950,
    retailPrice: 1700,
    sku: 'LK-RLX-012',
    category: 'TSHIRT',
    imageFile: 'lc4.webp',
    variants: [
      { size: 'S', color: 'Gray', stockQuantity: 18 },
      { size: 'M', color: 'Gray', stockQuantity: 28 },
      { size: 'L', color: 'Gray', stockQuantity: 22 },
      { size: 'XL', color: 'Gray', stockQuantity: 18 },
      { size: 'XXL', color: 'Gray', stockQuantity: 10 },
    ],
  },
]

async function seedProducts() {
  console.log('Seeding Locked test products...\n')

  const imagesDir = path.join(__dirname, '..', 'public', 'images', 'products')
  const session = getSession()

  try {
    for (const product of testProducts) {
      // Check if product already exists
      const existing = await session.run(
        'MATCH (p:Product {sku: $sku}) RETURN p',
        { sku: product.sku }
      )

      if (existing.records.length > 0) {
        console.log(`  Skipped: ${product.name} (already exists)`)
        continue
      }

      // Upload image to MinIO
      const imagePath = path.join(imagesDir, product.imageFile)
      let imageUrl = ''
      if (fs.existsSync(imagePath)) {
        imageUrl = await uploadImage(imagePath)
        console.log(`  Uploaded image: ${product.imageFile}`)
      } else {
        console.log(`  Warning: Image not found: ${imagePath}`)
      }

      // Create product + variants in a single transaction
      const productId = `prod-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      const now = new Date().toISOString()

      await session.run(
        `
        CREATE (p:Product {
          id: $id,
          name: $name,
          description: $description,
          brand: $brand,
          gender: $gender,
          stockPrice: $stockPrice,
          retailPrice: $retailPrice,
          sku: $sku,
          category: $category,
          images: $images,
          createdAt: $now,
          updatedAt: $now
        })
        `,
        {
          id: productId,
          name: product.name,
          description: product.description,
          brand: product.brand,
          gender: product.gender,
          stockPrice: product.stockPrice,
          retailPrice: product.retailPrice,
          sku: product.sku,
          category: product.category,
          images: imageUrl ? [imageUrl] : [],
          now,
        }
      )

      // Create variants
      for (const variant of product.variants) {
        const variantId = `var-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
        await session.run(
          `
          MATCH (p:Product {id: $productId})
          CREATE (v:ProductVariant {
            id: $variantId,
            productId: $productId,
            size: $size,
            color: $color,
            stockQuantity: $stockQuantity,
            images: []
          })-[:VARIANT_OF]->(p)
          `,
          {
            productId,
            variantId,
            size: variant.size,
            color: variant.color,
            stockQuantity: variant.stockQuantity,
          }
        )
      }

      const totalStock = product.variants.reduce((sum, v) => sum + v.stockQuantity, 0)
      console.log(`  Created: ${product.name} (${product.variants.length} variants, ${totalStock} total stock)`)
    }

    console.log('\nDone! Locked products seeded successfully.')
    console.log('Visit http://localhost:3000 to shop premium men\'s t-shirts.')
  } catch (error) {
    console.error('Error seeding products:', error)
  } finally {
    await session.close()
    await closeDriver()
  }
}

seedProducts()
