import { useDispatch, useSelector } from 'react-redux'
import { nextStep, prevStep, selectCurrentStep, selectIsFinished, finishForm} from '../redux/slices/formSlice'
import Step1PersonalInfo from './Step1PersonalInfo'
import Step2Education from './Step2Education'
import Step3Experience from './Step3Experience'
import Step4Skills from './Step4Skills'
import Step5AdditionalInfo from './Step5AdditionalInfo'
import Step6Review from './Step6Review'
import { selectErrors, selectFields, updateField, validateStep } from '../redux/slices/validationSlice'
import { useEffect, useState } from 'react'
import ResumePreview from './ResumePreview'

function App() {
  const currentStep = useSelector(selectCurrentStep)
  const errors = useSelector(selectErrors)
  const fields = useSelector(selectFields)
  const dispatch = useDispatch()
  const isFinished = useSelector(selectIsFinished)

  const [pendingNext, setPendingNext] = useState(false);

  const handleNext = () => {
    dispatch(validateStep({ step: currentStep }));
    setPendingNext(true);
  };

  useEffect(() => {
    if (pendingNext) {
      const hasErrors = Object.keys(errors).length > 0;
      if (!hasErrors) {
        dispatch(nextStep());
      }
      setPendingNext(false);
    }
  }, [errors, pendingNext, dispatch]);


  const handlePrev = () => dispatch(prevStep())

  const handleChange = (field, value) => {
      dispatch(updateField({ field, value }))
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1PersonalInfo handleChange={handleChange} errors={errors} fields={fields} />;
      case 2:
        return <Step2Education handleChange={handleChange} errors={errors} fields={fields} />;
      case 3:
        return <Step3Experience handleChange={handleChange} errors={errors} fields={fields} />;
      case 4:
        return <Step4Skills handleChange={handleChange} errors={errors} fields={fields} />;
      case 5:
        return <Step5AdditionalInfo handleChange={handleChange} fields={fields} />;
      case 6:
        return <Step6Review handleChange={handleChange} errors={errors} fields={fields} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-cyan-300 to-blue-950">
      <div className="bg-white rounded-lg shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">Создание резюме</h1>
        {isFinished ? <ResumePreview fields={fields} /> : renderStep()}

        <div className="flex justify-between items-center mt-8">
          <button
            onClick={handlePrev}
            className="text-sm text-gray-500 hover:underline disabled:opacity-30"
          >
            Назад
          </button>

          {currentStep < 6 ? (
            <button
              onClick={handleNext}
              className="bg-cyan-700 text-white px-6 py-2 rounded hover:bg-cyan-800 transition"
            >
              Далее
            </button>
          ) : (
            <button
              className="bg-cyan-700 text-white px-6 py-2 rounded hover:bg-cyan-800 transition"
              onClick={() => dispatch(finishForm())}
            >
              Отправить
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
 
export default App
