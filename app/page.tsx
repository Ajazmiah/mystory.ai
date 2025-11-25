import Image from "next/image";
import StoryForm from "./components/StoryForm/StoryForm";
import StoryCard from "./components/StoryCard/StoryCard";

export default function Home() {
  const mockStory = `
  The Adventure of Lila and the Star Balloon
  
  Lila was a cheerful little girl who loved collecting colorful balloons. One afternoon, she found a shiny silver balloon floating gently near her window. Attached to the string was a tiny glowing star!
  
  When Lila touched it, the star blinked happily and whispered, “I need your help! I fell from the Sky Garden, and I can’t find my way back.”
  
  Excited and a little nervous, Lila held the balloon tight and said, “Don’t worry. I’ll get you home.”
  
  Suddenly, a warm wind lifted her off the ground!
  Up, up, up she floated—past rooftops, clouds, and even a friendly flock of glowing birds. With the little star guiding her, Lila reached a giant golden gate covered in sparkling vines.
  
  “This is it,” the star said softly. “The Sky Garden.”
  
  Inside, everything glowed—flowers shined like lanterns, butterflies left trails of glitter, and the moon was big enough to touch.
  
  But the Sky Garden was dim. “Our light grows weak when a star goes missing,” explained a moonbeam fairy.
  
  Lila gently placed the little star back into a glowing star bush. Instantly, the Sky Garden brightened. The flowers beamed, the butterflies sparkled, and the whole sky shimmered beautifully again.
  
  The fairy smiled. “Thank you, brave Lila. You’ve saved our home.”
  
  Before Lila could reply, the balloon softly drifted her back down to her bedroom. She woke up in bed, holding a small silver star charm.
  
  She smiled. Maybe it was all a dream… or maybe magic had really visited her room that night...
  `;
  
  return (
    <>
    <StoryForm/>
    <StoryCard story={mockStory}/>
    </>
  )

}