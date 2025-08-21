"use server";

import { createSupabaseClient } from "@/lib/client";
import { auth, currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

// Types
interface UploadImagesResult {
  imageUrls?: string[];
  error?: string;
}

interface GenerateImageResult {
  generatedImageUrl?: string;
  error?: string;
}

interface SaveUserDataResult {
  success: boolean;
  error?: string;
}

// Upload images to Supabase storage
export async function uploadImages(formData: FormData): Promise<UploadImagesResult> {
  try {
    const { userId } = await auth();
    if (!userId) {
      return { error: "User not authenticated" };
    }

    const supabase = createSupabaseClient();
    const files = formData.getAll("images") as File[];

    if (files.length === 0) {
      return { error: "No files provided" };
    }

    const uploadPromises = files.map(async (file, index) => {
      const fileExt = file.name.split('.').pop();
      const fileName = `${userId}/${Date.now()}_${index}.${fileExt}`;

      const { data, error } = await supabase.storage
        .from('user-images')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (error) {
        throw new Error(`Failed to upload ${file.name}: ${error.message}`);
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('user-images')
        .getPublicUrl(fileName);

      return urlData.publicUrl;
    });

    const imageUrls = await Promise.all(uploadPromises);
    return { imageUrls };

  } catch (error) {
    console.error("Upload error:", error);
    return { error: error instanceof Error ? error.message : "Failed to upload images" };
  }
}

// Generate image using OpenAI (placeholder - replace with your OpenAI integration)
export async function generateImage(prompt: string, imageUrls: string[]): Promise<GenerateImageResult> {
  try {
    const { userId } = await auth();
    if (!userId) {
      return { error: "User not authenticated" };
    }

    // TODO: Replace this with your actual OpenAI API call
    // Example implementation:
    /*
    const response = await fetch('https://api.openai.com/v1/images/edits', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        image: imageUrls[0], // You'll need to handle this properly for OpenAI
        prompt: prompt,
        n: 1,
        size: "1024x1024"
      }),
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error?.message || 'Failed to generate image');
    }

    return { generatedImageUrl: data.data[0].url };
    */

    // Placeholder implementation - replace with actual OpenAI call
    await new Promise(resolve => setTimeout(resolve, 2000));
    return { generatedImageUrl: imageUrls[0] }; // Using first uploaded image as placeholder

  } catch (error) {
    console.error("Generate image error:", error);
    return { error: error instanceof Error ? error.message : "Failed to generate image" };
  }
}

// Save user data to database
export async function saveUserImageData(generatedImageUrl: string): Promise<SaveUserDataResult> {
  try {
    const user = await currentUser();
    if (!user) {
      return { success: false, error: "User not authenticated" };
    }

    const supabase = createSupabaseClient();

    // First, check if user exists and update or insert
    const { data: existingUser, error: selectError } = await supabase
      .from('users')
      .select('id, credits')
      .eq('id', user.id)
      .single();

    if (selectError && selectError.code !== 'PGRST116') {
      // PGRST116 is "not found" error, which is expected for new users
      throw new Error(`Database error: ${selectError.message}`);
    }

    if (existingUser) {
      // Update existing user
      const newCredits = Math.max(0, (existingUser.credits || 10) - 1);
      
      const { error: updateError } = await supabase
        .from('users')
        .update({
          generated_image_url: generatedImageUrl,
          credits: newCredits,
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id);

      if (updateError) {
        throw new Error(`Failed to update user: ${updateError.message}`);
      }
    } else {
      // Insert new user
      const { error: insertError } = await supabase
        .from('users')
        .insert({
          id: user.id,
          name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username || 'Unknown User',
          email: user.emailAddresses[0]?.emailAddress || '',
          generated_image_url: generatedImageUrl,
          credits: 9 // Start with 9 since we're using 1 credit for this generation
        });

      if (insertError) {
        throw new Error(`Failed to create user: ${insertError.message}`);
      }
    }

    revalidatePath('/edit');
    return { success: true };

  } catch (error) {
    console.error("Save user data error:", error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "Failed to save user data" 
    };
  }
}

// Combined function to handle the full image processing workflow
export async function processImageGeneration(prompt: string, imageUrls: string[]): Promise<{
  success: boolean;
  generatedImageUrl?: string;
  error?: string;
}> {
  try {
    // Generate image
    const generateResult = await generateImage(prompt, imageUrls);
    if (generateResult.error || !generateResult.generatedImageUrl) {
      return { success: false, error: generateResult.error };
    }

    // Save to database
    const saveResult = await saveUserImageData(generateResult.generatedImageUrl);
    if (!saveResult.success) {
      return { success: false, error: saveResult.error };
    }

    return { 
      success: true, 
      generatedImageUrl: generateResult.generatedImageUrl 
    };

  } catch (error) {
    console.error("Process image generation error:", error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "Failed to process image generation" 
    };
  }
}

// Get user credits
export async function getUserCredits(): Promise<{ credits: number; error?: string }> {
  try {
    const { userId } = await auth();
    if (!userId) {
      return { credits: 0, error: "User not authenticated" };
    }

    const supabase = createSupabaseClient();
    const { data, error } = await supabase
      .from('users')
      .select('credits')
      .eq('id', userId)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw new Error(error.message);
    }

    return { credits: data?.credits || 10 }; // Default 10 credits for new users

  } catch (error) {
    console.error("Get user credits error:", error);
    return { 
      credits: 0, 
      error: error instanceof Error ? error.message : "Failed to get user credits" 
    };
  }
}