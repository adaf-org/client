"use client"
import { useForm } from "react-hook-form"
import { BlogPost } from "@/types"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

interface FilterFormData {
  search: string
  tag: string
}

interface BlogFilterProps {
  posts: BlogPost[]
  searchTerm: string
  selectedTag: string
  filteredCount: number
  totalItems: number
  onSearchChange: (value: string) => void
  onTagChange: (tag: string) => void
  onClearFilters: () => void
}

export function BlogFilter({
  posts,
  searchTerm,
  selectedTag,
  filteredCount,
  totalItems,
  onSearchChange,
  onTagChange,
  onClearFilters
}: BlogFilterProps) {
  const form = useForm<FilterFormData>({
    defaultValues: {
      search: searchTerm,
      tag: selectedTag
    }
  })

  const uniqueTags = Array.from(new Set(posts.map(post => post.tag)))

  const handleSearchChange = (value: string) => {
    onSearchChange(value)
    form.setValue('search', value)
  }

  const handleTagChange = (tag: string) => {
    onTagChange(tag)
    form.setValue('tag', tag)
  }

  const handleClearFilters = () => {
    onClearFilters()
    form.reset()
  }

  return (
    <div className="mb-8 p-6 bg-muted/50 rounded-lg border">
      <div className="flex justify-between mb-4">
        <h3 className="text-lg font-semibold">Filter Posts</h3>
        <span className="text-xs text-normal text-muted-foreground ml-2 inline-block">
          Showing ({filteredCount} of {totalItems})
        </span>
      </div>

      <Form {...form}>
        <div className="grid grid-cols-1 gap-4 items-end">
          <FormField
            control={form.control}
            name="search"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground my-1">
                  Search
                </FormLabel>
                <FormControl>
                  <div className="flex">
                    <Input
                      placeholder="Search posts..."
                      {...field}
                      onChange={(e) => {
                        field.onChange(e);
                        handleSearchChange(e.target.value);
                      }}
                      className="py-6 w-full mr-1"
                    />

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleClearFilters}
                      className="h-full"
                    >
                      Clear Filters
                    </Button>
                  </div>
                </FormControl>
              </FormItem>
            )}
          />

          <div className="space-y-2">
            <Label className="text-muted-foreground mb-4">Filter by Tag</Label>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant={selectedTag === "" ? "default" : "outline"}
                size="sm"
                onClick={() => handleTagChange("")}
              >
                All
              </Button>
              {uniqueTags.map((tag) => (
                <Button
                  key={tag}
                  type="button"
                  variant={selectedTag === tag ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleTagChange(tag)}
                >
                  {tag}
                </Button>
              ))}
            </div>
          </div>

          {/* <div className="flex items-end">
            <Button
              type="button"
              variant="ghost"
              onClick={handleClearFilters}
              className="w-full"
            >
              Clear Filters
            </Button>
          </div> */}

          {/* <div className="flex items-end">
            <div className="text-sm text-muted-foreground">
              Showing {filteredCount} of {totalItems} posts
            </div>
          </div> */}
        </div>
      </Form>
    </div>
  );
}
