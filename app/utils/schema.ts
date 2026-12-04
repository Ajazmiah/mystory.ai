import { title } from 'process'
import z, { string } from 'zod'

export const storySchema = z.object({
    id: z.string().min(1),
    body: z.string().min(1),
    title: z.string().min(1)
})


export const questionSchema = z.object({
    id: z.string().min(1),
    question: string().min(1),
    options: string().min(1),
    correct_answer:string().min(1)
})

export type StoryData = z.infer<typeof storySchema>
export type questionsData = z.infer<typeof questionSchema[]>