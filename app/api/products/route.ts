// app/api/products/route.ts

import { NextRequest, NextResponse } from 'next/server'
// import { PrismaClient } from '@prisma/client'
import { prisma } from '@/app/shared/lib/prisma';



/**
 * GET /api/products
 *
 * Features:
 * - pagination
 * - search
 * - sorting
 * - category filter
 * - stock filter
 * - response metadata
 */

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)

    /**
     * Query Params
     */
    const page = Number(searchParams.get('page') ?? '1')
    const limit = Number(searchParams.get('limit') ?? '10')
    const search = searchParams.get('search') ?? ''
    const categoryId = searchParams.get('categoryId')
    const sortBy = searchParams.get('sortBy') ?? 'createdAt'
    const orderBy = searchParams.get('orderBy') === 'asc' ? 'asc' : 'desc'
    const inStock = searchParams.get('inStock')

    /**
     * Validation
     */
    const allowedSortFields = [
      'name',
      'price',
      'stock',
      'createdAt',
    ]

    if (!allowedSortFields.includes(sortBy)) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid sort field',
        },
        { status: 400 }
      )
    }

    if (page < 1 || limit < 1) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid pagination value',
        },
        { status: 400 }
      )
    }

    /**
     * Build Filters
     */
    const whereClause = { AND: [] as Record<string, unknown>[] }

    /**
     * Search
     */
    if (search) {
      whereClause.AND.push({
        OR: [
          {
            name: {
              contains: search,
              mode: 'insensitive',
            },
          },
          {
            description: {
              contains: search,
              mode: 'insensitive',
            },
          },
        ],
      })
    }

    /**
     * Category Filter
     */
    if (categoryId) {
      whereClause.AND.push({
        categoryId,
      })
    }

    /**
     * Stock Filter
     */
    if (inStock === 'true') {
      whereClause.AND.push({
        stock: {
          gt: 0,
        },
      })
    }

    /**
     * Pagination
     */
    const skip = (page - 1) * limit

    /**
     * Query Database
     */
    const [products, total] = await Promise.all([
      prisma.products.findMany({
        where: whereClause.AND.length
          ? whereClause
          : undefined,

        include: {
          category: {
            select: {
              id: true,
              name: true,
            },
          },
        },

        orderBy: {
          [sortBy]: orderBy,
        },

        skip,
        take: limit,
      }),

      prisma.products.count({
        where: whereClause.AND.length
          ? whereClause
          : undefined,
      }),
    ])

    /**
     * Response
     */
    return NextResponse.json(
      {
        success: true,

        data: products,

        meta: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
          hasNextPage: skip + limit < total,
          hasPrevPage: page > 1,
        },
      },
      {
        status: 200,
      }
    )
  } catch (error) {
    console.error('GET_PRODUCTS_ERROR', error)
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
      },
      {
        status: 500,
      }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const { name, description, price, stock, categoryId } = body

    if (!name || !description || !price || !stock || !categoryId) {
      return NextResponse.json(
        {
          success: false,
          message: 'Missing required fields',
        },
        { status: 400 }
      )
    }

    const product = await prisma.products.create({
      data: {
        name,
        description,
        price,
        stock,
        categoryId,
      },
    })

    return NextResponse.json(
      {
        success: true,
        data: product,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('CREATE_PRODUCT_ERROR', error)
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
      },
      { status: 500 }
    )
  }
}
