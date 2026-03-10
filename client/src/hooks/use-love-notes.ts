import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { type InsertLoveNote } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

// Helper for parsing safely
function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useLoveNotes() {
  return useQuery({
    queryKey: [api.loveNotes.list.path],
    queryFn: async () => {
      const res = await fetch(api.loveNotes.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Gagal memuat pesan cinta 🥺");
      const data = await res.json();
      return parseWithLogging(api.loveNotes.list.responses[200], data, "loveNotes.list");
    },
  });
}

export function useCreateLoveNote() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertLoveNote) => {
      const validated = api.loveNotes.create.input.parse(data);
      const res = await fetch(api.loveNotes.create.path, {
        method: api.loveNotes.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const errorData = await res.json();
          throw new Error(errorData.message || "Validasi gagal 😢");
        }
        throw new Error("Gagal mengirim pesan cinta 💔");
      }
      
      const responseData = await res.json();
      return parseWithLogging(api.loveNotes.create.responses[201], responseData, "loveNotes.create");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.loveNotes.list.path] });
      toast({
        title: "Yay! 💌",
        description: "Pesan cintamu sudah tersimpan~",
      });
    },
    onError: (error) => {
      toast({
        title: "Oh no! 🥺",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}
