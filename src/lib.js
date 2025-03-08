import fs from 'fs'

const randomIndex = (max) => Math.floor(Math.random() * max)

const chooseRandom = (randFn = randomIndex) => () => {
    // TODO implement the chooseRandom function.
}

const createPrompt = () => {
    // TODO implement the chooseRandom function.
}

const createQuestions = () => {
    // TODO implement the chooseRandom function.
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