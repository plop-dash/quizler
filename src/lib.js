import fs from 'fs'

const randomIndex = (max) => Math.floor(Math.random() * max)

const chooseRandom = (randFn = randomIndex) => {
  return (arr=[], numItems) => {
    if (arr.length === 0 || arr.length === 1) return arr;
    if (!numItems || numItems > arr.length || numItems < 1) {
      numItems = randFn(arr.length) + 1;
    }
    const chosen = new Set();
    while (chosen.size < numItems) {
      chosen.add(arr[randFn(arr.length)]);
    }
    return Array.from(chosen);
  } 
}

const createPrompt = ({ numQuestions = 1, numChoices = 2 } = {}) => {
  const prompts = [];
  for (let questionNum = 1; questionNum <= numQuestions; questionNum++) {
    prompts.push({ 
      type: 'input', 
      name: `question-${questionNum}`, 
      message: `Enter question ${questionNum}` });
    for (let choiceNum = 1; choiceNum <= numChoices; choiceNum++) {
      prompts.push({
        type: 'input',
        name: `question-${questionNum}-choice-${choiceNum}`,
        message: `Enter answer choice ${choiceNum} for question ${questionNum}`
      });
    }
  }
  return prompts;
}

const createQuestions = (questionsAndChoices={}) => {
  let questions = [];
  Object.entries(questionsAndChoices).forEach(([key, value]) => {
    if (key.startsWith('question-') && !key.includes('choice')) {
      const questionNum = key.split('-')[1];
      
      let question = {
        type: `list`, 
        name: key,
        message: value,
        choices: []
      }
      questions.push(question);
    }
  });
  Object.entries(questionsAndChoices).forEach(([key, value]) => {
    if (key.includes('choice')) {
      const questionNum = key.split('-')[1];
      let question = questions.find(q => q.name === `question-${questionNum}`);
      if (question) {
        question.choices.push(value);
      }
    }
  });
  return questions;
}


const readFile = path =>
  new Promise((resolve, reject) => {
    fs.readFile(path, (err, data) => (err ? reject(err) : resolve(data)))
  })

const writeFile = (path, data) =>
  new Promise((resolve, reject) => {
    fs.writeFile(path, data, err =>
      err ? reject(err) : resolve('File saved successfully')
    )
  })

export { chooseRandom, createPrompt, createQuestions, readFile, writeFile }