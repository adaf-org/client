"use client"
import { useState, useMemo, useEffect } from 'react'

export interface FilterOptions<T> {
  searchTerm?: string
  selectedTag?: string
  filterFn?: (items: T[], searchTerm: string, selectedTag: string) => T[]
}

export interface UsePaginationProps<T> {
  items: T[]
  itemsPerPage?: number
  initialPage?: number
  filterOptions?: FilterOptions<T>
}

export interface UsePaginationReturn<T> {
  currentPage: number
  totalPages: number
  startIndex: number
  endIndex: number
  currentItems: T[]
  filteredItems: T[]
  handlePageChange: (page: number) => void
  getPageNumbers: (number | 'ellipsis')[]
  canGoPrevious: boolean
  canGoNext: boolean
  totalItems: number
  filteredCount: number
}

export function usePagination<T>({
  items,
  itemsPerPage = 9,
  initialPage = 1,
  filterOptions
}: UsePaginationProps<T>): UsePaginationReturn<T> {
  const [currentPage, setCurrentPage] = useState(initialPage)

  const filteredItems = useMemo(() => {
    if (!filterOptions?.filterFn) return items
    
    const searchTerm = filterOptions.searchTerm || ''
    const selectedTag = filterOptions.selectedTag || ''
    
    return filterOptions.filterFn(items, searchTerm, selectedTag)
  }, [items, filterOptions])

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage

  useEffect(() => {
    setCurrentPage(1)
  }, [filteredItems.length])

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const currentItems = filteredItems.slice(startIndex, endIndex)

  const getPageNumbers = useMemo((): (number | 'ellipsis')[] => {
    const pages: (number | 'ellipsis')[] = []
    const maxVisiblePages = 5
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i)
        }
        pages.push('ellipsis')
        pages.push(totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1)
        pages.push('ellipsis')
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i)
        }
      } else {
        pages.push(1)
        pages.push('ellipsis')
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i)
        }
        pages.push('ellipsis')
        pages.push(totalPages)
      }
    }
    
    return pages
  }, [currentPage, totalPages])

  const canGoPrevious = currentPage > 1
  const canGoNext = currentPage < totalPages

  return {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    currentItems,
    filteredItems,
    handlePageChange,
    getPageNumbers,
    canGoPrevious,
    canGoNext,
    totalItems: items.length,
    filteredCount: filteredItems.length
  }
}