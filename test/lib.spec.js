import jsv from 'jsverify'
import _ from 'underscore'

import { chooseRandom, createPrompt, createQuestions } from '../src/lib.js'

describe('chooseRandom', () => {
  const testArray = ['apple', 'banana', 'cherry', 'date', 'elderberry']

  it('returns an empty array when given an empty array', () => {
    jsv.assert(
      jsv.forall(jsv.integer, (numItems) => {
        return chooseRandom()([], numItems).length === 0
      })
    )
  })

  it('returns a random selection with the specified number of items', () => {
    jsv.assert(
      jsv.forall(jsv.integer(1, testArray.length), (numItems) => {
        const result = chooseRandom()(testArray, numItems)
        return result.length === numItems && result.every((item) => testArray.includes(item))
      })
    )
  })

  it('returns a randomly sized selection when numItems is not provided', () => {
    jsv.assert(
      jsv.forall(jsv.constant(testArray), (arr) => {
        const result = chooseRandom()(arr)
        return result.length > 0 && result.length <= arr.length && result.every((item) => arr.includes(item))
      })
    )
  })

  it('does not modify the original array', () => {
    jsv.assert(
      jsv.forall(jsv.constant(testArray), (arr) => {
        const originalCopy = [...arr]
        chooseRandom()(arr, 3)
        return JSON.stringify(arr) === JSON.stringify(originalCopy)
      })
    )
  })

  it('returns a randomly sized array if numItems is greater than or less than array length', () => {
    jsv.assert(
      jsv.forall(jsv.constant(testArray), jsv.integer(-10, 100), (arr, numItems) => {
        const result = chooseRandom()(arr, numItems)
        return result.length > 0 && result.length <= arr.length && result.every((item) => arr.includes(item))
      })
    )
  })

  it('returns a shuffled subset', () => {
    jsv.assert(
      jsv.forall(jsv.constant(testArray), jsv.integer(1, testArray.length), (arr, numItems) => {
        const result = chooseRandom()(arr, numItems)
        return result.length === numItems && result.every((item) => arr.includes(item))
      })
    )
  })
})

describe('createPrompt', () => {
  const options = { tests: 1 }
  it('Should return an array even if passed in undefined or no object', () => {
    jsv.assert(() => Array.isArray(createPrompt()), options)
    jsv.assert(() => Array.isArray(createPrompt({})), options)
    jsv.assert(() => Array.isArray(createPrompt(undefined)), options)
  })
  it('Should always have at least one question and two choices with it', () => {
    jsv.assert(() => createPrompt().length === 3, options)
    jsv.assert(() => createPrompt({}).length === 3, options)
    jsv.assert(() => createPrompt(undefined).length === 3, options)
  })
  it('Should default to 1 question and 2 choices', () => {
    const prompts = [
      {
        type: 'input',
        name: 'question-1',
        message: 'Enter question 1'
      },
      {
        type: 'input',
        name: 'question-1-choice-1',
        message: 'Enter answer choice 1 for question 1'
      },
      {
        type: 'input',
        name: 'question-1-choice-2',
        message: 'Enter answer choice 2 for question 1'
      }
    ]
    jsv.assert(() => {
      return (
        _.isEqual(createPrompt(), prompts) &&
        _.isEqual(createPrompt({}), prompts) &&
        _.isEqual(createPrompt(undefined), prompts)
      )
    }, options)
  })
  it('Should always return an array of length numQuestions + (numQuestions * numChoices)', () =>
    jsv.assertForall(
      '{ numQuestions: nat; numChoices: nat }',
      r =>
        createPrompt(r).length ===
        r.numQuestions + r.numQuestions * r.numChoices
    ))
})

describe('createQuestions', () => {
  const options = { tests: 1 }
  it('Should return an array even if passed in undefined or no object', () => {
    jsv.assert(() => Array.isArray(createQuestions()), options)
    jsv.assert(() => Array.isArray(createQuestions({})), options)
    jsv.assert(() => Array.isArray(createQuestions(undefined)), options)
  })
  it('Should return an empty array if no object is provided', () => {
    jsv.assert(() => createQuestions().length === 0, options)
    jsv.assert(() => createQuestions({}).length === 0, options)
    jsv.assert(() => createQuestions(undefined).length === 0, options)
  })
  it('Should return question objects with their corresponding question and choices', () =>
    jsv.assertForall(
      jsv.record({
        'question-1': jsv.string,
        'question-1-choice-1': jsv.string,
        'question-1-choice-2': jsv.string,
        'question-2': jsv.string,
        'question-2-choice-1': jsv.string,
        'question-2-choice-2': jsv.string
      }),
      r =>
        _.isEqual(createQuestions(r), [
          {
            type: 'list',
            name: 'question-1',
            message: r['question-1'],
            choices: [r['question-1-choice-1'], r['question-1-choice-2']]
          },
          {
            type: 'list',
            name: 'question-2',
            message: r['question-2'],
            choices: [r['question-2-choice-1'], r['question-2-choice-2']]
          }
        ])
    ))
})
