'use client'
import {useState} from "react";

interface Quiz {
    title: string
    description: string
    questionType: 'multiple' | 'single'
    choices: Answer[] | []
    answers: [] | string[]
}

interface Answer {
    id: string
    title: string
}

export function QuizBuilder() {
    const [formData, setFormData] = useState<Quiz>({
        title: '',
        description: '',
        questionType: 'single',
        choices: [],
        answers: []
    })
    const [isPending, setIsPending] = useState(false)
    const [quizQuestions, setQuizQuestions] = useState([])
    const [quizAnswers, setQuizAnswers] = useState([])

    const createQuiz = (e: any, formData: Quiz) => {
        e.preventDefault()
        const title = formData.title
        const description = formData.description
        // const questions = JSON.parse(formData.get('questions'))
        // todo save it to the Store with an unique id
    }

    const handleFormInput = (e) => {
        const value = e.target.value
        const name = e.target.getAttribute('name')

        setFormData((prevState) => {
            return {
                ...prevState,
                [name]: value
            }
        })
    }

    const addAnswerChoice = () => {
        const choice = {
            id: Date.now().toString() + Math.random(10000),
            title: '',
        }

        setFormData((prevState) => {
            return {
                ...prevState,
                choices: [...prevState.choices, choice]
            }
        })
    }

    const handleAnswerInput = (e) => {
        const value = e.target.value
        const id = e.target.getAttribute('id')

        const choice = formData.choices.find((item) => {
            return item.id === id
        })

        if(choice) {
            choice.title = value
            setFormData((prevState) => {
                return {
                    ...prevState,
                    choices: [...prevState.choices, choice]
                }
            })
        }
    }

    const handleChoiceInput = (e: any, id: string , questionType: 'single' | 'multiple' ) => {
        if(questionType === 'single') {
            setQuizAnswers([id])
        } else {
            setQuizAnswers((prevState) => prevState())
        }
    }

    return (
        <div className={'mx-auto w-full max-w-3xl'}>
            <form className={'w-full flex flex-col items-start justify-start'}
                  onSubmit={(e) => createQuiz(e, formData)}>

                <div className={'flex-col'}>
                    <h2>Question Type: </h2>
                    <div className={'flex'}>
                        <div className={'p-2 w-full flex items-center justify-start gap-x-2'}>
                            <input id={'radio-input-single'} name={'questionType'} type={'radio'} value={'single'}
                                   onChange={(e) => handleFormInput(e)} checked={formData.questionType === 'single'}/>
                            <label htmlFor={'radio-input-single'} className={'py-1 mt-1'}>Single</label>
                        </div>
                        <div className={'p-2 w-full flex items-center justify-start gap-x-2'}>
                            <input id={'radio-input-multiple'} name={'questionType'} type={'radio'} value={'multiple'}
                                   onChange={(e) => handleFormInput(e)} checked={formData.questionType === 'multiple'}/>
                            <label htmlFor={'radio-input-multiple'} className={'py-1 mt-1'}>Multiple</label>
                        </div>
                    </div>
                </div>
                <div className={'p-2 w-full flex flex-col items-start justify-start'}>
                    <label htmlFor={'title'} className={'py-1 mt-1'}>Title</label>
                    <input placeholder={'Enter quiz title'} id={'title'}
                           className={'rounded-2xl w-full px-4 py-2 h-10 border-1 border-amber-600'} type={'text'}
                           name={'title'} value={formData.title} disabled={isPending}
                           onInput={(e) => handleFormInput(e)}/>
                </div>
                <div className={'p-2 w-full flex flex-col items-start justify-start'}>
                    <label htmlFor={'description'} className={'py-1 mt-1'}>Description</label>
                    <input placeholder={'Enter quiz description'} id={'description'}
                           className={'rounded-2xl w-full px-4 py-2 h-10 border-1 border-amber-600'} type={'text'}
                           name={'description'} value={formData.description} disabled={isPending}
                           onInput={(e) => handleFormInput(e)}/>
                </div>
                <div className={'p-2 w-full flex flex-col items-start justify-start'}>
                    <button className={'bg-emerald-600 text-amber-50 cursor-pointer px-4 py-2 rounded-2xl'}
                            type="button" onClick={() => addAnswerChoice()}>
                        Add Answer Choice
                    </button>
                </div>
                {
                    formData.choices.map((item) => (
                        <div key={item.id} className={'p-2 w-full flex flex-col items-start justify-start'}>
                            <label htmlFor={item.id} className={'py-1 mt-1'}>Choice Title</label>
                            <input placeholder={'Enter choice description'} id={item.id}
                                   className={'rounded-2xl w-full px-4 py-2 h-10 border-1 border-amber-600'}
                                   type={'text'} name={'choice'} value={item.title}
                                   onInput={(e) => handleAnswerInput(e)}/>
                            <div>
                                {
                                    formData.questionType === 'single' && (
                                    <div>
                                        <input id={'radio-input-single-answer' + item.id} name={'answerChoice'} type={'radio'} value={item.id}
                                               onChange={(e) => handleChoiceInput(e, item.id, 'single')} checked={formData.answers.includes(item.id)}/>
                                        <label className={'py-1 mt-1'} htmlFor={'#radio-input-single-answer' + item.id}>Mark as correct answer</label>
                                    </div>
                                )
                                }
                                {
                                    formData.questionType === 'multiple' && (
                                    <div>
                                        <div>
                                            <input id={'checkbox-input-multiple-answer' + item.id} name={'answerChoice'} type={'checkbox'} value={item.id}
                                                   onChange={(e) => handleChoiceInput(e, item.id, 'multiple')} checked={formData.answers.includes(item.id)}/>
                                            <label className={'py-1 mt-1'} htmlFor={'#checkbox-input-multiple-answer' + item.id}>Mark as correct answer</label>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                }
                <div className={'p-2 w-full flex flex-col items-start justify-start'}>
                    <button className={'bg-amber-600 text-amber-50 cursor-pointer px-4 py-2 rounded-2xl'} type="submit"
                            disabled={isPending}>
                        {isPending ? 'Submitting ....' : 'Create Quiz'}
                    </button>
                </div>
            </form>
        </div>
    )
}