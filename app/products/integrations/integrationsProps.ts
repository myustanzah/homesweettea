export namespace ProductType {
  export namespace GetListProducts {
    export interface RequestProps {
      page?: number
      limit?: number
      search?: string
      categoryId?: string
    }

    export interface ProductItem {
      id: string
      name: string
      description?: string
      price: number
      image?: string
      rating: number
      reviewCount: number
      isPopular: boolean
      isFeatured: boolean
      preparationTime?: string
      calories?: number
      tags: string[]
    }

    export interface ResponseProps {
      success: boolean
      message: string
      data: ProductItem[]
      meta: {
        page: number
        limit: number
        total: number
        totalPages: number
        hasNextPage: boolean
        hasPrevPage: boolean
      }
    }
  }
}