import StudyPredictor from './services/StudyPredictor';
import StudyForm from './components/StudyForm';

function App() {
  const predictor = new StudyPredictor();
  return(
    <div>
      <h1>AI Study Predictor</h1>
      <StudyForm predictor={predictor} />
    </div>
  );
}
export default App;
