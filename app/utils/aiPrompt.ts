type promptProps = {
    promptType: string,
    promptData: object
}

export const prompt = (promptType, promptData) => {
    switch (promptType) {
        case 'storyGeneration':
          var {} = promptData
          break;
      
        case 'questionGeneration':
          // code
          break;
      
        default:
          // code if no case matches
      }
}