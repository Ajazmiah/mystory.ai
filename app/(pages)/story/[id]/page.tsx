import StoryCard from "@/app/components/StoryCard/StoryCard";
import { supabase } from "@/app/lib/supabase";
import { notFound } from "next/navigation";

type PageProps = {
  params: { id: string } | Promise<{ id: string }>;
};

export default async function Story({ params }: PageProps) {
  // unwrap if it's a Promise
  const { id } = await params;

  const { data, error } = await supabase
    .from("stories")
    .select("id,title,body")
    .eq("id", id)
    .single();

  if (error || !data) {
    notFound();
  }

  console.log("SUPA", data)

  return <StoryCard story={data} />;
}