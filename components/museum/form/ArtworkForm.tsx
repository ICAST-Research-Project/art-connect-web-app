/* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm, SubmitHandler } from "react-hook-form";
// import { z } from "zod";

// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { useRouter } from "next/navigation";
// import { artworkSchema } from "@/schemas";
// import { Button } from "@/components/ui/button";
// import Dropdown from "./Dropdown";
// import { toast } from "sonner";
// import { Textarea } from "@/components/ui/textarea";
// import { createArtwork } from "@/actions/artwork";
// import { Uploader } from "./Uploader";
// import { Loader2 } from "lucide-react";
// import { ArtistSelect } from "./ArtistSelect";

// type FormInput = z.input<typeof artworkSchema>; // artistId?: string; meAsArtist?: boolean
// type FormOutput = z.output<typeof artworkSchema>;

// const ArtworkForm = () => {
//   const router = useRouter();

//   const form = useForm<FormInput>({
//     resolver: zodResolver(artworkSchema),
//     defaultValues: {
//       title: "",
//       description: "",
//       artistId: "",
//       categoryId: "",
//       imageUrls: [],
//       meAsArtist: false,
//     },
//   });

//   const { isSubmitting } = form.formState;

//   // const onSubmit = async (values: z.infer<typeof artworkSchema>) => {
//   const onSubmit: SubmitHandler<FormInput> = async (values) => {
//     const data: FormOutput = artworkSchema.parse(values);
//     const result = await createArtwork(data);
//     if (result.success) {
//       toast("Artwork created successfully");
//       router.push(`/museum/artworks/${result.data.id}`);
//     } else {
//       toast("Something went wrong!");
//     }
//   };

//   return (
//     <Form {...form}>
//       <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
//         <FormField
//           control={form.control}
//           name="title"
//           render={({ field }) => (
//             <FormItem className="flex flex-col gap-1">
//               <FormLabel>Artwork Title</FormLabel>
//               <FormControl>
//                 <Input
//                   required
//                   placeholder="Artwork title"
//                   {...field}
//                   className="min-h-12 border border-gray-200 bg-light-600 p-4 text-base font-semibold placeholder:font-normal placeholder:text-slate-500"
//                 />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />
//         <FormField
//           control={form.control}
//           name="description"
//           render={({ field }) => (
//             <FormItem className="flex flex-col gap-1">
//               <FormLabel>Description</FormLabel>
//               <FormControl>
//                 <Textarea
//                   required
//                   placeholder="description"
//                   {...field}
//                   className="min-h-12 border border-gray-100 bg-light-600 p-4 text-base font-semibold placeholder:font-normal placeholder:text-slate-500"
//                 />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />
//         <FormField
//           control={form.control}
//           name="artistId"
//           render={({ field }) => (
//             <FormItem className="flex flex-col gap-1">
//               <FormLabel>Artist Name</FormLabel>
//               <FormControl>
//                 {/* <Input
//                   required
//                   placeholder="artist name"
//                   {...field}
//                   className="min-h-12 border border-gray-100 bg-light-600 p-4 text-base font-semibold placeholder:font-normal placeholder:text-slate-500"
//                 /> */}
//                 <ArtistSelect value={field.value} onChange={field.onChange} />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />
//         <FormField
//           control={form.control}
//           name="categoryId"
//           render={({ field }) => (
//             <FormItem className="w-full">
//               <FormLabel>Select Artwork Category</FormLabel>
//               <FormControl>
//                 <Dropdown
//                   onChangeHandler={field.onChange}
//                   value={field.value}
//                 />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />
//         <FormField
//           control={form.control}
//           name="imageUrls"
//           render={({ field }) => (
//             <FormControl>
//               <Uploader onUploadComplete={field.onChange} value={field.value} />
//             </FormControl>
//           )}
//         />
//         <Button
//           type="submit"
//           className="min-h-12 w-full text-white bg-blue-500 flex items-center justify-center"
//           disabled={isSubmitting}
//         >
//           {isSubmitting && <Loader2 className="animate-spin h-4 w-4 mr-2" />}
//           {isSubmitting ? "Submitting..." : "Add Artwork"}
//         </Button>
//       </form>
//     </Form>
//   );
// };

// export default ArtworkForm;

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";
import { createArtwork, updateArtworkByMuseumAdmin } from "@/actions/artwork";

import { Loader2 } from "lucide-react";
import { Uploader } from "./Uploader";
import Dropdown from "./Dropdown";
import { ArtistSelect } from "./ArtistSelect";
import { useEffect } from "react";

// Schema for museum (no meAsArtist option, artist is always required)
const museumArtworkSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  categoryId: z.string().min(1, "Category is required"),
  artistId: z.string().min(1, "Artist is required"),
  imageUrls: z.array(z.string()).min(1, "At least one image is required"),
});

type FormInput = z.infer<typeof museumArtworkSchema>;

interface ArtworkFormProps {
  id?: string;
  initialValues?: {
    title: string;
    description: string;
    categoryId: string;
    artistId: string;
    imageUrls: string[];
    meAsArtist?: boolean;
  };
}

const ArtworkForm = ({ id, initialValues }: ArtworkFormProps) => {
  const router = useRouter();
  const isEdit = Boolean(id);

  const form = useForm<FormInput>({
    resolver: zodResolver(museumArtworkSchema),
    defaultValues: {
      title: initialValues?.title ?? "",
      description: initialValues?.description ?? "",
      artistId: initialValues?.artistId ?? "",
      categoryId: initialValues?.categoryId ?? "",
      imageUrls: initialValues?.imageUrls ?? [],
    },
  });

  // Reset once on mount with server provided values
  useEffect(() => {
    if (initialValues) {
      form.reset({
        title: initialValues.title,
        description: initialValues.description,
        artistId: initialValues.artistId,
        categoryId: initialValues.categoryId,
        imageUrls: initialValues.imageUrls,
      });
    }
  }, [initialValues, form]);

  const { isSubmitting } = form.formState;

  const onSubmit = async (values: FormInput) => {
    try {
      // Add meAsArtist: false since museum always selects an artist
      const payload = { ...values, meAsArtist: false };

      if (isEdit) {
        const result = await updateArtworkByMuseumAdmin({
          id: id!,
          ...payload,
        });
        if (result.success) {
          toast.success("Artwork updated successfully");
          router.push(`/museum/artworks/${id}`);
          return;
        }
        toast.error(result.message || "Failed to update artwork");
      } else {
        const result = await createArtwork(payload);
        if (result.success) {
          toast.success("Artwork created successfully");
          router.push(`/museum/artworks/${result.data.id}`);
          return;
        }
        toast.error(result.message || "Failed to create artwork");
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Unexpected error");
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1">
              <FormLabel>Artwork Title</FormLabel>
              <FormControl>
                <Input
                  required
                  placeholder="Artwork title"
                  {...field}
                  className="min-h-12 border border-gray-200 bg-light-600 p-4 text-base font-semibold placeholder:font-normal placeholder:text-slate-500"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1">
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="description"
                  {...field}
                  className="min-h-12 border border-gray-100 bg-light-600 p-4 text-base font-semibold placeholder:font-normal placeholder:text-slate-500"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="artistId"
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1">
              <FormLabel>Select Artist</FormLabel>
              <FormControl>
                <ArtistSelect value={field.value} onChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="categoryId"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Select Artwork Category</FormLabel>
              <FormControl>
                <Dropdown
                  onChangeHandler={field.onChange}
                  value={field.value}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="imageUrls"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Uploader
                  onUploadComplete={field.onChange}
                  value={field.value}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="min-h-12 w-full text-white bg-blue-500 flex items-center justify-center"
          disabled={isSubmitting}
        >
          {isSubmitting && <Loader2 className="animate-spin h-4 w-4 mr-2" />}
          {isEdit ? "Update Changes" : "Add Artwork"}
        </Button>
      </form>
    </Form>
  );
};

export default ArtworkForm;
