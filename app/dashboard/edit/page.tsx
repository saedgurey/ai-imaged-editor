"use client"

import { useState, useRef, DragEvent, ChangeEvent, useMemo, useEffect } from "react"
import Image from "next/image"
import { ImageIcon, X, Plus, Loader2, Sparkles, CreditCard } from "lucide-react"
import { toast } from "sonner"
import { uploadImages, processImageGeneration, getUserCredits } from "@/lib/actions/imageActions"

export default function EditPage() {
  // --- STATE MANAGEMENT ---
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [prompt, setPrompt] = useState<string>("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadedImageUrls, setUploadedImageUrls] = useState<string[]>([])
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [userCredits, setUserCredits] = useState<number>(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const previewUrls = useMemo(() => {
    return selectedFiles.map(file => URL.createObjectURL(file))
  }, [selectedFiles])

  useEffect(() => {
    return () => { previewUrls.forEach(url => URL.revokeObjectURL(url)) }
  }, [previewUrls])

  // Load user credits on component mount
  useEffect(() => {
    const loadCredits = async () => {
      const { credits, error } = await getUserCredits()
      if (error) {
        console.error("Failed to load credits:", error)
        toast.error("Failed to load credits")
      } else {
        setUserCredits(credits)
      }
    }
    loadCredits()
  }, [])

  // --- UPLOAD FUNCTION ---
  const uploadImagesToStorage = async (files: File[]): Promise<string[]> => {
    setIsUploading(true)
    
    try {
      const formData = new FormData()
      files.forEach(file => {
        formData.append('images', file)
      })

      const result = await uploadImages(formData)
      
      if (result.error) {
        throw new Error(result.error)
      }

      if (!result.imageUrls || result.imageUrls.length === 0) {
        throw new Error("No URLs returned from upload")
      }

      return result.imageUrls
    } finally {
      setIsUploading(false)
    }
  }

  // --- EVENT HANDLERS ---

  const addFilesToList = (files: FileList) => {
    const newFiles = Array.from(files)
    
    // Validate file types
    const validFiles = newFiles.filter(file => file.type.startsWith('image/'))
    if (validFiles.length !== newFiles.length) {
      toast.error("Only image files are allowed")
    }
    
    // Validate file sizes (max 10MB per file)
    const oversizedFiles = validFiles.filter(file => file.size > 10 * 1024 * 1024)
    if (oversizedFiles.length > 0) {
      toast.error("Some files are too large. Maximum size is 10MB per file.")
      return
    }

    setSelectedFiles(prev => [...prev, ...validFiles])
    // Reset state for a new job
    setUploadedImageUrls([])
    setGeneratedImage(null)
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) addFilesToList(e.target.files)
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    if (e.dataTransfer.files) addFilesToList(e.dataTransfer.files)
  }

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index))
    if (selectedFiles.length === 1) {
      // If removing the last file, clear everything
      setUploadedImageUrls([])
      setGeneratedImage(null)
    }
  }

  const handleClearAll = () => {
    setSelectedFiles([])
    setUploadedImageUrls([])
    setPrompt("")
    setGeneratedImage(null)
  }

  // --- SUBMISSION LOGIC ---

  const handleSubmit = async () => {
    if (selectedFiles.length === 0) {
      toast.error("Please upload at least one image")
      return
    }
    if (!prompt.trim()) {
      toast.error("Please enter a prompt")
      return
    }
    if (userCredits < 1) {
      toast.error("Insufficient credits. You need at least 1 credit to generate an image.")
      return
    }
    
    setIsGenerating(true)
    setGeneratedImage(null) // Clear previous result
    
    try {
      // Step 1: Upload images if they haven't been already
      let imageUrls = uploadedImageUrls
      if (imageUrls.length === 0) {
        toast.info("Uploading images...")
        imageUrls = await uploadImagesToStorage(selectedFiles)
        setUploadedImageUrls(imageUrls) // Cache the URLs
        toast.success("Images uploaded successfully!")
      }
      
      // Step 2: Generate image and save to database
      toast.info("Generating image...")
      const result = await processImageGeneration(prompt, imageUrls)
      
      if (!result.success || !result.generatedImageUrl) {
        throw new Error(result.error || "Failed to generate image")
      }
      
      setGeneratedImage(result.generatedImageUrl)
      setUserCredits(prev => Math.max(0, prev - 1)) // Update credits locally
      toast.success("Image generated successfully!")

    } catch (error: any) {
      console.error("Error during image generation:", error)
      toast.error(error.message || "Failed to generate image")
    } finally {
      setIsGenerating(false)
    }
  }

  // --- RENDER LOGIC ---

  const isLoading = isUploading || isGenerating
  const canSubmit = selectedFiles.length > 0 && prompt.trim() && userCredits > 0 && !isLoading

  return (
    <div className="mx-auto w-full max-w-7xl p-4 md:p-8">
      {/* Header with Credits */}
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">AI Image Editor</h1>
        <div className="flex items-center gap-2 rounded-lg bg-purple-100 px-4 py-2">
          <CreditCard className="h-5 w-5 text-purple-600" />
          <span className="font-semibold text-purple-800">
            {userCredits} credits
          </span>
        </div>
      </div>

      <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Inputs */}
        <div className="flex flex-col gap-6">
          {selectedFiles.length === 0 ? (
            <div 
              className="flex h-full min-h-[50vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center hover:border-purple-400 hover:bg-purple-50 transition-colors" 
              onDragOver={(e) => e.preventDefault()} 
              onDrop={handleDrop}
            >
              <div className="cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">Drag and drop images</h3>
                <p className="mt-1 text-sm text-gray-500">or click to select files</p>
                <p className="mt-2 text-xs text-gray-400">Max 10MB per file</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-800">
                  Selected images ({selectedFiles.length})
                </h2>
                <button 
                  onClick={handleClearAll} 
                  className="flex items-center gap-2 text-sm font-medium text-red-500 transition hover:text-red-700 disabled:opacity-50" 
                  disabled={isLoading}
                >
                  <X className="h-4 w-4" />
                  <span>Clear All</span>
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                {previewUrls.map((url, index) => (
                  <div key={url} className="group relative aspect-square w-full overflow-hidden rounded-lg">
                    <Image src={url} alt={`Selected image ${index + 1}`} fill className="object-cover" />
                    <button
                      onClick={() => removeFile(index)}
                      disabled={isLoading}
                      className="absolute top-2 right-2 rounded-full bg-red-500 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100 disabled:opacity-50"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                <button 
                  onClick={() => fileInputRef.current?.click()} 
                  className="flex aspect-square w-full items-center justify-center rounded-lg border-2 border-dashed border-gray-300 text-gray-500 transition hover:bg-gray-100 disabled:opacity-50" 
                  aria-label="Add more images" 
                  disabled={isLoading}
                >
                  <Plus className="h-8 w-8" />
                </button>
              </div>
            </>
          )}

          <div className="flex flex-col gap-4">
            <div>
              <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
                Edit Instructions
              </label>
              <textarea 
                id="prompt"
                value={prompt} 
                onChange={(e) => setPrompt(e.target.value)} 
                placeholder="Describe how you want to edit the image... (e.g., 'Remove the background', 'Change the sky to sunset', 'Add a vintage filter')" 
                className="w-full rounded-lg border border-gray-300 p-3 text-sm shadow-sm focus:border-purple-500 focus:ring-purple-500 disabled:opacity-50" 
                rows={4} 
                disabled={isLoading || selectedFiles.length === 0} 
              />
            </div>
            
            <button 
              onClick={handleSubmit} 
              disabled={!canSubmit} 
              className="flex w-full items-center justify-center rounded-lg bg-purple-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
            >
              {isUploading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Uploading...
                </>
              ) : isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate (1 credit)
                </>
              )}
            </button>

            {userCredits < 1 && (
              <p className="text-sm text-red-600 text-center">
                Insufficient credits. You need at least 1 credit to generate an image.
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Output */}
        <div className="flex h-full min-h-[50vh] flex-col items-center justify-center rounded-lg border border-gray-200 bg-gray-50 p-6">
          {isLoading && (
            <div className="text-center text-gray-500">
              <Loader2 className="mx-auto h-12 w-12 animate-spin" />
              <p className="mt-4 text-lg">
                {isUploading ? "Uploading your images..." : "Generating your image..."}
              </p>
              <p className="text-sm text-gray-400 mt-2">This may take a few moments</p>
            </div>
          )}
          
          {!isLoading && generatedImage && (
            <div className="w-full">
              <div className="relative w-full max-w-lg mx-auto aspect-square overflow-hidden rounded-lg">
                <Image 
                  src={generatedImage} 
                  alt="Generated image" 
                  fill 
                  className="object-contain" 
                />
              </div>
              <div className="mt-4 text-center">
                <a
                  href={generatedImage}
                  download="generated-image.jpg"
                  className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
                >
                  Download Image
                </a>
              </div>
            </div>
          )}
          
          {!isLoading && !generatedImage && (
            <div className="text-center text-gray-500">
              <Sparkles className="mx-auto h-12 w-12" />
              <p className="mt-4 text-lg">Your generated image will appear here</p>
              <p className="text-sm text-gray-400 mt-2">
                Upload images and enter a prompt to get started
              </p>
            </div>
          )}
        </div>
      </main>
      
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
        multiple 
      />
    </div>
  )
}