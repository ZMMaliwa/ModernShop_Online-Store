"use client"

import { useState, useTransition } from "react"
import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface Category {
  id: string
  name: string
}

interface ProductFiltersProps {
  categories: Category[]
}

export default function ProductFilters({ categories }: ProductFiltersProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  // Get current filter values from URL
  const currentCategoryId = searchParams.get("category")
  const currentMinPrice = searchParams.get("minPrice") ? Number.parseFloat(searchParams.get("minPrice")!) : 0
  const currentMaxPrice = searchParams.get("maxPrice") ? Number.parseFloat(searchParams.get("maxPrice")!) : 1000
  const currentSort = searchParams.get("sort") || "featured"

  // Local state for price range
  const [priceRange, setPriceRange] = useState<[number, number]>([currentMinPrice, currentMaxPrice])

  // Create a new searchParams string by merging the current
  // searchParams with a provided key/value pair
  const createQueryString = (params: Record<string, string | null>) => {
    const newSearchParams = new URLSearchParams(searchParams.toString())

    // Add or update searchParams
    Object.entries(params).forEach(([key, value]) => {
      if (value === null) {
        newSearchParams.delete(key)
      } else {
        newSearchParams.set(key, value)
      }
    })

    return newSearchParams.toString()
  }

  // Handle category filter change
  const handleCategoryChange = (categoryId: string) => {
    startTransition(() => {
      router.push(
        `${pathname}?${createQueryString({
          category: categoryId === currentCategoryId ? null : categoryId,
        })}`,
      )
    })
  }

  // Handle price filter change
  const handlePriceChange = () => {
    startTransition(() => {
      router.push(
        `${pathname}?${createQueryString({
          minPrice: priceRange[0].toString(),
          maxPrice: priceRange[1].toString(),
        })}`,
      )
    })
  }

  // Handle sort change
  const handleSortChange = (sort: string) => {
    startTransition(() => {
      router.push(
        `${pathname}?${createQueryString({
          sort,
        })}`,
      )
    })
  }

  // Handle reset filters
  const handleResetFilters = () => {
    startTransition(() => {
      router.push(pathname)
      setPriceRange([0, 1000])
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Filters</h3>
        <Button variant="outline" size="sm" onClick={handleResetFilters} className="w-full" disabled={isPending}>
          Reset Filters
        </Button>
      </div>

      <Accordion type="multiple" defaultValue={["categories", "price", "sort"]}>
        <AccordionItem value="categories">
          <AccordionTrigger>Categories</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {categories.map((category) => (
                <div key={category.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`category-${category.id}`}
                    checked={currentCategoryId === category.id}
                    onCheckedChange={() => handleCategoryChange(category.id)}
                    disabled={isPending}
                  />
                  <Label htmlFor={`category-${category.id}`} className="text-sm cursor-pointer">
                    {category.name}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price">
          <AccordionTrigger>Price Range</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <Slider
                defaultValue={priceRange}
                min={0}
                max={1000}
                step={10}
                value={priceRange}
                onValueChange={(value) => setPriceRange(value as [number, number])}
                disabled={isPending}
              />
              <div className="flex items-center space-x-2">
                <Input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={priceRange[1]}
                  className="h-8"
                  value={priceRange[0]}
                  onChange={(e) => {
                    const value = Number.parseFloat(e.target.value)
                    if (!isNaN(value) && value >= 0 && value <= priceRange[1]) {
                      setPriceRange([value, priceRange[1]])
                    }
                  }}
                  disabled={isPending}
                />
                <span>to</span>
                <Input
                  type="number"
                  inputMode="numeric"
                  min={priceRange[0]}
                  max={1000}
                  className="h-8"
                  value={priceRange[1]}
                  onChange={(e) => {
                    const value = Number.parseFloat(e.target.value)
                    if (!isNaN(value) && value >= priceRange[0] && value <= 1000) {
                      setPriceRange([priceRange[0], value])
                    }
                  }}
                  disabled={isPending}
                />
              </div>
              <Button size="sm" onClick={handlePriceChange} disabled={isPending}>
                Apply
              </Button>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="sort">
          <AccordionTrigger>Sort By</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {[
                { value: "featured", label: "Featured" },
                { value: "newest", label: "Newest" },
                { value: "price-asc", label: "Price: Low to High" },
                { value: "price-desc", label: "Price: High to Low" },
              ].map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`sort-${option.value}`}
                    checked={currentSort === option.value}
                    onCheckedChange={() => handleSortChange(option.value)}
                    disabled={isPending}
                  />
                  <Label htmlFor={`sort-${option.value}`} className="text-sm cursor-pointer">
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
