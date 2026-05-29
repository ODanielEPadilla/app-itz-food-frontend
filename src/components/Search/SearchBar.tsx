"use client";

import { useEffect } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  searchQuery: z.string().min(1, "Nombre del restaurante es requerido"),
});

type SearchForm = z.infer<typeof formSchema>;

type Props = {
  onSubmit: (formData: SearchForm) => void;
  onReset?: () => void;
  placeHolder: string;
  searchQuery?: string;
};

export default function SearchBar({
  onSubmit,
  onReset,
  placeHolder,
  searchQuery = "",
}: Props) {
  const form = useForm<SearchForm>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      searchQuery: "",
    },
  });

  useEffect(() => {
    form.reset({ searchQuery });
  }, [form, searchQuery]);

  const handleReset = () => {
    form.reset({ searchQuery: "" });
    onReset?.();
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className={`flex items-center gap-3 justify-between flex-row border-2 rounded-full p-3 ${
        form.formState.errors.searchQuery && "border-red-500"
      }`}
    >
      <Search
        strokeWidth={2.5}
        size={30}
        className="ml-1 text-orange-500 hidden md:block"
      />
      <Input
        {...form.register("searchQuery")}
        className="border-none shadow-none text-x1 focus-visible:ring-0"
        placeholder={placeHolder}
      />
      <Button onClick={handleReset} type="button" variant="outline" className="rounded-full">
        Limpiar
      </Button>
      <Button type="submit" className="rounded-full bg-orange-500">
        Buscar
      </Button>
    </form>
  );
}
