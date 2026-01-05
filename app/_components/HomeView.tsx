import { BookOpen } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import QuizCard from './QuizCard';
import { Quiz } from '@/types/quiz';

interface HomeViewProps {
  onStartQuiz: (quizId: string, quiz: Quiz) => void;
    onViewDashboard: () => void;
}



function HomeView({ onStartQuiz, onViewDashboard }:HomeViewProps) {


const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [loading, setLoading] = useState(true)

     // Fetch quizzes

     useEffect(()=> {
      fetchQuizzes()
     },[])


     const fetchQuizzes = async () => {
        try {
            const res = await fetch("/api/quizzes")
            const data = await res.json()
            setQuizzes(data.quizzes)
        } catch (error) {
            console.error("Error fetching quizzes", error)
        }finally{
            setLoading(false)
        }
     }

     const handleStartQuiz = (quizId: string) => {
  const quiz = quizzes.find(q => q.id === quizId);
  if (!quiz) return; // ✅ تأكد أنه موجود
  onStartQuiz(quizId, quiz);
};
  return (
    <div className='min-h-screen bg-white'>
     <div className='container mx-auto px-4 py-8'>

          {/* Header */}

        <div className='text-center mb-12'>

            <h1 className='text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-4'>Web Development Quiz</h1>
            <p className='text-gray-500 text-xl'>Test your knowledge and track your progress</p>
        </div>


         {/* Dashboard Button */}

         <div className='flex items-center justify-center  mb-8'>

          <button onClick={onViewDashboard} className='btn-primary '> <BookOpen size={20} /> View Dashboard</button>
         </div>

          {/* Loading */}

          {loading && (
            <div className='text-center py-12'>
              <div className='animate-spin rounded-full w-16 h-16 border-t-4 border-b-4 border-emerald-400 mx-auto'></div>
            </div>
          )}

           {/* Quiz Cards */}

        {!loading && (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'>

            {quizzes?.map((quiz)=> (
              <QuizCard
              key = {quiz.id!}
              id={quiz.id!}
              name = {quiz?.name}
              icon = {quiz.icon}
              questionCount={quiz?.questions?.length}
              onStart= {handleStartQuiz}

              />
            ))}
          </div>
        )}   

     </div>
    </div>
  )
}

export default HomeView