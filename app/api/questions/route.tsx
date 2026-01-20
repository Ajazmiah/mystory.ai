import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { Question } from "@/app/types/types";

const DATA_PATH = path.join(process.cwd(), "data/questions.json");

type FormattedQuestions = {
    [storyId: string]: Question[];
  };

export async function POST(req: Request) {
  const body = await req.json();

  console.log("__BODY___", body)

  const { storyId, questions } = body;

  let data:FormattedQuestions= {};

  try {
    const file = await fs.readFile(DATA_PATH, "utf-8");
    data = JSON.parse(file);
  } catch {
    // file may not exist yet
  }

  data = {...data, ...questions}

  await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2));
  return Response.json({ success: true });

}
