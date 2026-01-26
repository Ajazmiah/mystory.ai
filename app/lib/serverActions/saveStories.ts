"use server"
import { Story } from '@/app/types/types';
import fs from 'fs/promises';
import path from 'path';
import { stringify } from 'querystring';


interface SaveStories {
    story: Story 
}


export async function saveStories({ story }: SaveStories) {

    const DATA_PATH = path.join(process.cwd(), 'data/stories.json')
    let data: Story[] = []

    try {
        const file = await fs.readFile(DATA_PATH, 'utf-8');
        data = JSON.parse(file)

    } catch {
        //file might not exist yet 
    }

    data.push(story)

    console.log("Data", data)
    console.log("story", story)

    await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2))


}