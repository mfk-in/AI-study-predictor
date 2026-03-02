class StudyPredictor {
    constructor() {
        this.baseStudyHours = 2;
    }
    predict(sleepHours, classHours, focusLevel) {
        let recommendedHours = 
            this.baseStudyHours +
            (classHours * 0.5) +
            (focusLevel * 0.8) -
            (sleepHours * 0.2);
        
        if (recommendedHours < 1)
            recommendedHours = 1;

        return recommendedHours.toFixed(1);
    }
}
export default StudyPredictor;